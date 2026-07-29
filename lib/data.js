import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export function readJSON(file) {
  const filePath = path.join(dataDir, file);
  if (!fs.existsSync(filePath)) return null;
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}

export function writeJSON(file, data) {
  const filePath = path.join(dataDir, file);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function readCategories() {
  return readJSON('categories.json') || [];
}

export function readHits() {
  return readJSON('hits.json') || {};
}

export function writeHits(hits) {
  writeJSON('hits.json', hits);
}

export function clearHits() {
  writeJSON('hits.json', {});
}

export function incrementHit(productId) {
  const hits = readHits();
  hits[productId] = (hits[productId] || 0) + 1;
  writeHits(hits);
}

export function readProducts() {
  const products = readJSON('products.json') || [];
  const hits = readHits();
  return products.map((p) => ({ ...p, hitCount: hits[p.id] || 0 }));
}

export function readSiteSettings() {
  return readJSON('site-settings.json') || { siteEnabled: true };
}

export function writeSiteSettings(settings) {
  writeJSON('site-settings.json', settings);
}

export function readProgress() {
  return readJSON('parse-progress.json') || { progress: 0, total: 0, status: 'Очікування' };
}

export function writeProgress(data) {
  writeJSON('parse-progress.json', data);
}

export function resetProgress() {
  writeProgress({ progress: 0, total: 0, status: 'Очікування' });
}