import { NextResponse } from 'next/server';
import { readProducts, writeJSON, writeProgress, resetProgress } from '@/lib/data';
import fs from 'fs';
import path from 'path';
import axios from 'axios';
import pLimit from 'p-limit';

const FAILED_IMAGES_PATH = path.join(process.cwd(), 'data', 'failed-images.json');

function readFailedList() {
  try {
    if (!fs.existsSync(FAILED_IMAGES_PATH)) return [];
    const raw = fs.readFileSync(FAILED_IMAGES_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeFailedList(list) {
  try {
    const dir = path.dirname(FAILED_IMAGES_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(FAILED_IMAGES_PATH, JSON.stringify(list, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed to write failed-images.json:', e.message);
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function downloadImage(url, filepathWithoutExt, retries = 3, timeout = 15000) {
  const backoffs = [500, 1500, 3000];
  for (let i = 0; i < retries; i++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout + 2000);
    try {
      const response = await axios({
        url,
        responseType: 'stream',
        timeout,
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });
      clearTimeout(timeoutId);

      const contentType = response.headers['content-type'] || '';
      let ext = '';
      if (contentType.includes('image/png')) ext = '.png';
      else if (contentType.includes('image/jpeg')) ext = '.jpg';
      else if (contentType.includes('image/webp')) ext = '.webp';
      else if (contentType.includes('image/gif')) ext = '.gif';
      else if (contentType.includes('image/svg+xml')) ext = '.svg';
      else {
        const urlExt = url.split('.').pop().split('?')[0].toLowerCase();
        if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(urlExt)) {
          ext = '.' + (urlExt === 'jpg' ? 'jpg' : urlExt);
        } else {
          ext = '.jpg';
        }
      }

      const filepath = filepathWithoutExt + ext;
      const writer = fs.createWriteStream(filepath);
      response.data.pipe(writer);
      await new Promise((resolve, reject) => {
        writer.on('finish', resolve);
        writer.on('error', reject);
      });
      return { success: true, ext };
    } catch (e) {
      clearTimeout(timeoutId);
      if (i === retries - 1) {
        console.error(`Failed to download ${url}:`, e.message);
        return { success: false, ext: null };
      }
      await sleep(backoffs[i] || 3000);
    }
  }
  return { success: false, ext: null };
}

export async function POST(request) {
  try {
    let onlyFailed = false;
    try {
      const body = await request.json();
      onlyFailed = !!body?.onlyFailed;
    } catch {
      onlyFailed = false;
    }

    resetProgress();
    writeProgress({
      progress: 0,
      total: 0,
      status: onlyFailed ? 'Повторне завантаження помилкових зображень...' : 'Починаємо оновлення зображень...',
    });

    const allProducts = readProducts();

    let productsToProcess = allProducts;
    if (onlyFailed) {
      const failedList = readFailedList();
      const failedIds = new Set(failedList.map((f) => f.productId));
      productsToProcess = allProducts.filter((p) => failedIds.has(p.id));
    }

    const total = productsToProcess.length;
    let processed = 0;
    let downloaded = 0;
    let skipped = 0;
    let failed = 0;
    const newFailedList = [];

    const limit = pLimit(10);

    const processProduct = async (product) => {
      const id = product.id;
      const originalImages = product.originalImages || [];
      if (originalImages.length === 0) {
        return product;
      }

      const imagesDir = path.join(process.cwd(), 'public', 'images', 'products', id);
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true });
      }

      const newLocalImages = [];
      const tasks = [];

      for (let i = 0; i < originalImages.length; i++) {
        const imgUrl = originalImages[i];
        const baseName = path.join(imagesDir, String(i));

        const exts = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'];
        let found = false;
        for (const ext of exts) {
          const testPath = baseName + ext;
          if (fs.existsSync(testPath)) {
            newLocalImages.push(`/images/products/${id}/${i}${ext}`);
            skipped++;
            found = true;
            break;
          }
        }
        if (found) continue;

        const task = limit(async () => {
          const result = await downloadImage(imgUrl, baseName);
          if (result.success && result.ext) {
            newLocalImages.push(`/images/products/${id}/${i}${result.ext}`);
            downloaded++;
            return true;
          } else {
            failed++;
            newFailedList.push({ productId: id, index: i, url: imgUrl });
            return false;
          }
        });
        tasks.push(task);
      }

      await Promise.all(tasks);

      if (newLocalImages.length === 0) {
        newLocalImages.push('/no-image.jpg');
      }

      product.images = newLocalImages;
      return product;
    };

    const chunkSize = 10;
    for (let i = 0; i < productsToProcess.length; i += chunkSize) {
      const chunk = productsToProcess.slice(i, i + chunkSize);
      const chunkPromises = chunk.map((p) => processProduct(p));
      const updatedChunk = await Promise.all(chunkPromises);

      for (let j = 0; j < updatedChunk.length; j++) {
        const updatedProduct = updatedChunk[j];
        const idxInAll = allProducts.findIndex((p) => p.id === updatedProduct.id);
        if (idxInAll !== -1) {
          allProducts[idxInAll] = updatedProduct;
        }
      }

      processed += chunk.length;
      if (processed % 20 === 0 || processed === total) {
        const progress = total > 0 ? Math.round((processed / total) * 100) : 100;
        writeProgress({
          progress: Math.min(progress, 95),
          total: processed,
          status: `Оброблено ${processed} з ${total} товарів, завантажено: ${downloaded}, пропущено: ${skipped}, помилок: ${failed}`,
        });
        writeJSON('products.json', allProducts);
      }
    }

    writeJSON('products.json', allProducts);
    writeFailedList(newFailedList);

    writeProgress({
      progress: 100,
      total: processed,
      status: `Готово! Перевірено ${processed} товарів, завантажено ${downloaded}, пропущено ${skipped}, помилок ${failed}`,
    });

    return NextResponse.json({
      success: true,
      downloaded,
      skipped,
      failed,
      total: processed,
      failedCount: newFailedList.length,
    });
  } catch (error) {
    console.error(error);
    writeProgress({ progress: 0, total: 0, status: `Помилка: ${error.message}` });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}