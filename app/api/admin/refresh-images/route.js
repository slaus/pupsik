import { NextResponse } from 'next/server';
import { readProducts, writeJSON, writeProgress, resetProgress } from '@/lib/data';
import fs from 'fs';
import path from 'path';
import axios from 'axios';
import http from 'http';
import https from 'https';
import pLimit from 'p-limit';

const FAILED_IMAGES_PATH = path.join(process.cwd(), 'data', 'failed-images.json');

const httpAgent = new http.Agent({ keepAlive: true, maxSockets: 8 });
const httpsAgent = new https.Agent({ keepAlive: true, maxSockets: 8 });

const httpClient = axios.create({
  httpAgent,
  httpsAgent,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
  },
});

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

function classifyError(e) {
  if (e.response) return `HTTP ${e.response.status}`;
  if (e.code) return e.code;
  if (e.name === 'CanceledError' || e.name === 'AbortError') return 'TIMEOUT';
  return e.message ? e.message.slice(0, 40) : 'UNKNOWN';
}

function isPermanentError(e) {
  if (!e.response) return false;
  const status = e.response.status;
  return status === 404 || status === 410 || status === 403;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function downloadImage(url, filepathWithoutExt, retries = 2, timeout = 15000) {
  const backoffs = [500, 1500];
  let lastErrorType = 'UNKNOWN';
  for (let i = 0; i < retries; i++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await httpClient({
        url,
        responseType: 'stream',
        timeout,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const contentType = response.headers['content-type'] || '';
      let ext = '';
      if (contentType.includes('image/png')) ext = '.png';
      else if (contentType.includes('image/jpeg')) ext = '.jpg';
      else if (contentType.includes('image/webp')) ext = '.webp';
      else {
        const urlExt = url.split('.').pop().split('?')[0].toLowerCase();
        if (['jpg', 'jpeg', 'png', 'webp'].includes(urlExt)) {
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
      return { success: true, ext, errorType: null };
    } catch (e) {
      clearTimeout(timeoutId);
      lastErrorType = classifyError(e);
      if (isPermanentError(e)) {
        return { success: false, ext: null, errorType: lastErrorType };
      }
      if (i === retries - 1) {
        console.error(`Failed to download ${url}: ${lastErrorType}`);
        return { success: false, ext: null, errorType: lastErrorType };
      }
      await sleep(backoffs[i] || 1500);
    }
  }
  return { success: false, ext: null, errorType: lastErrorType };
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
    let writing = false;
    const newFailedList = [];
    const errorCounts = {};

    const limit = pLimit(8);

    const topErrorsString = () => {
      const entries = Object.entries(errorCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);
      if (entries.length === 0) return '';
      return ' [' + entries.map(([type, count]) => `${type}: ${count}`).join(', ') + ']';
    };

    const maybePersist = (force = false) => {
      if (writing && !force) return;
      if (processed % 50 === 0 || processed === total || force) {
        writing = true;
        try {
          const progress = total > 0 ? Math.round((processed / total) * 100) : 100;
          writeProgress({
            progress: Math.min(progress, 95),
            total: processed,
            status: `Оброблено ${processed} з ${total} товарів, завантажено: ${downloaded}, пропущено: ${skipped}, помилок: ${failed}${topErrorsString()}`,
          });
          writeJSON('products.json', allProducts);
        } finally {
          writing = false;
        }
      }
    };

    const processProduct = async (product) => {
      const id = product.id;
      const originalImages = product.originalImages || [];
      if (originalImages.length === 0) {
        processed++;
        maybePersist();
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

        const exts = ['.png', '.jpg', '.jpeg', '.webp'];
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
            const errType = result.errorType || 'UNKNOWN';
            errorCounts[errType] = (errorCounts[errType] || 0) + 1;
            newFailedList.push({ productId: id, index: i, url: imgUrl, error: errType });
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

      const idxInAll = allProducts.findIndex((p) => p.id === product.id);
      if (idxInAll !== -1) {
        allProducts[idxInAll] = product;
      }

      processed++;
      maybePersist();

      return product;
    };

    await Promise.allSettled(productsToProcess.map((product) => processProduct(product)));

    maybePersist(true);
    writeFailedList(newFailedList);

    writeProgress({
      progress: 100,
      total: processed,
      status: `Готово! Перевірено ${processed} товарів, завантажено ${downloaded}, пропущено ${skipped}, помилок ${failed}${topErrorsString()}`,
    });

    return NextResponse.json({
      success: true,
      downloaded,
      skipped,
      failed,
      total: processed,
      failedCount: newFailedList.length,
      errorCounts,
    });
  } catch (error) {
    console.error(error);
    writeProgress({ progress: 0, total: 0, status: `Помилка: ${error.message}` });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}