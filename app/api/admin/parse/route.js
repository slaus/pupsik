import { NextResponse } from 'next/server';
import { writeJSON, writeProgress, resetProgress, readProducts } from '@/lib/data';
import { slugify } from '@/lib/slugify';
import { XML_URL } from '@/lib/constants';
import axios from 'axios';
import xml2js from 'xml2js';
import { promisify } from 'util';

const parseString = promisify(xml2js.parseString);

async function isServerReachable(baseUrl, timeout = 3000) {
  try {
    await axios.head(baseUrl, { timeout });
    return true;
  } catch {
    return false;
  }
}

function getCategoryPath(categoryId, categoriesMap) {
  if (!categoryId || !categoriesMap.has(categoryId)) return [];
  const path = [];
  let current = categoriesMap.get(categoryId);
  while (current) {
    path.unshift(current.slug);
    current = current.parentId ? categoriesMap.get(current.parentId) : null;
  }
  return path;
}

function arraysEqual(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return false;
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export async function POST(request) {
  try {
    resetProgress();
    writeProgress({ progress: 0, total: 0, status: 'Починаємо парсинг...' });

    let existingProducts = [];
    try {
      existingProducts = readProducts() || [];
    } catch {
      existingProducts = [];
    }
    const existingMap = new Map(existingProducts.map((p) => [p.id, p]));

    let xmlContent;
    const formData = await request.formData();
    const file = formData.get('file');
    if (file) {
      const text = await file.text();
      xmlContent = text;
    } else {
      const { source } = await request.json();
      const url = source || XML_URL;
      const response = await axios.get(url, { timeout: 60000 });
      xmlContent = response.data;
    }

    writeProgress({ progress: 10, total: 0, status: 'Розбір XML...' });

    const result = await parseString(xmlContent);
    console.log('XML parsed successfully');

    if (!result.yml_catalog?.shop?.[0]) {
      throw new Error('Invalid XML structure: missing yml_catalog.shop');
    }
    const shop = result.yml_catalog.shop[0];
    if (!shop.categories?.[0]?.category) {
      throw new Error('No categories found in XML');
    }
    if (!shop.offers?.[0]?.offer) {
      throw new Error('No offers found in XML');
    }

    const categoriesRaw = shop.categories[0].category;
    const offersRaw = shop.offers[0].offer;

    console.log(`Found ${categoriesRaw.length} categories, ${offersRaw.length} offers`);

    const totalOffers = offersRaw.length;
    writeProgress({ progress: 15, total: totalOffers, status: `Знайдено ${totalOffers} товарів` });

    const categories = categoriesRaw.map((cat) => ({
      id: cat.$.id,
      parentId: cat.$.parentId || null,
      name: cat._,
      slug: slugify(cat._),
    }));
    writeJSON('categories.json', categories);
    writeProgress({ progress: 20, total: totalOffers, status: 'Категорії збережено' });

    const categoriesMap = new Map(categories.map((cat) => [cat.id, cat]));

    let serverAvailable = false;
    if (offersRaw.length > 0) {
      const firstOffer = offersRaw[0];
      const firstImage = firstOffer.picture?.[0] || firstOffer.image?.[0];
      if (firstImage) {
        try {
          const urlObj = new URL(firstImage);
          const baseUrl = urlObj.origin;
          serverAvailable = await isServerReachable(baseUrl);
          console.log(`Server ${baseUrl} is ${serverAvailable ? 'reachable' : 'NOT reachable'}`);
        } catch {
          serverAvailable = false;
        }
      }
    }

    const products = [];
    let processed = 0;
    let skippedImages = 0;
    let reusedImages = 0;
    let totalImages = 0;

    const processOffer = (offer, index) => {
      try {
        const attrs = offer.$;
        const id = attrs.id;
        const available = attrs.available === 'true';
        const stock = parseInt(offer.stock_quantity?.[0] || '0');
        const price = parseFloat(offer.price?.[0] || '0');
        const oldprice = offer.oldprice ? parseFloat(offer.oldprice[0]) : null;
        const name = offer.name?.[0] || '';
        const description = offer.description?.[0] || '';
        const categoryId = offer.categoryId?.[0] || '';
        const vendor = offer.vendor?.[0] || '';
        const brend = offer.brend?.[0] || offer.vendor?.[0] || '';
        const vendorCode = offer.vendorCode?.[0] || '';
        const pictures = (offer.picture || []).map((p) => p);
        const images = (offer.image || []).map((img) => img);
        const allImages = [...new Set([...pictures, ...images])];
        totalImages += allImages.length;

        const categorySlugs = getCategoryPath(categoryId, categoriesMap);

        const existing = existingMap.get(id);
        const imagesMatch =
          existing &&
          Array.isArray(existing.originalImages) &&
          arraysEqual(existing.originalImages, allImages);

        let localImages;
        if (
          imagesMatch &&
          Array.isArray(existing.images) &&
          existing.images.length > 0 &&
          !(existing.images.length === 1 && existing.images[0] === '/no-image.jpg' && allImages.length > 0)
        ) {
          localImages = existing.images;
          reusedImages++;
        } else {
          localImages = ['/no-image.jpg'];
          skippedImages++;
        }

        const params = {};
        if (offer.param) {
          for (const p of offer.param) {
            const nameAttr = p.$.name;
            const value = p._;
            const unit = p.$.unit || '';
            if (nameAttr) {
              params[nameAttr] = { value, unit };
            }
          }
        }

        return {
          id,
          available,
          stock,
          price,
          oldprice,
          name,
          description,
          categoryId,
          categorySlugs,
          vendor,
          brend,
          vendorCode,
          images: localImages,
          originalImages: allImages,
          params,
          slug: slugify(name),
        };
      } catch (err) {
        console.error(`Error processing offer ${index}:`, err);
        return {
          id: offer.$?.id || 'error-' + index,
          available: false,
          stock: 0,
          price: 0,
          oldprice: null,
          name: 'Ошибка парсинга',
          description: '',
          categoryId: '',
          categorySlugs: [],
          vendor: '',
          brend: '',
          vendorCode: '',
          images: ['/no-image.jpg'],
          originalImages: [],
          params: {},
          slug: 'error-' + index,
        };
      }
    };

    for (let i = 0; i < offersRaw.length; i++) {
      const product = processOffer(offersRaw[i], i);
      products.push(product);
      processed++;

      if (processed % 100 === 0 || processed === totalOffers) {
        writeJSON('products.json', products);
        const progress = 20 + Math.round((processed / totalOffers) * 75);
        writeProgress({
          progress: Math.min(progress, 95),
          total: processed,
          status: `Оброблено ${processed} з ${totalOffers} товарів, збережено старих картинок: ${reusedImages}, потребують завантаження: ${skippedImages}`,
        });
        console.log(`Прогрес: ${processed}/${totalOffers}`);
      }
    }

    writeJSON('products.json', products);
    writeProgress({
      progress: 100,
      total: products.length,
      status: `Готово! Завантажено ${products.length} товарів. Збережено старих картинок: ${reusedImages}, потребують завантаження: ${skippedImages}`,
    });

    return NextResponse.json({
      success: true,
      total: products.length,
      reusedImages,
      skippedImages,
      totalImages,
    });
  } catch (error) {
    console.error('FATAL ERROR:', error);
    writeProgress({ progress: 0, total: 0, status: `Помилка: ${error.message}` });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}