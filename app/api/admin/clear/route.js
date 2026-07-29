import { NextResponse } from 'next/server';
import { writeJSON, resetProgress, clearHits } from '@/lib/data';
import fs from 'fs';
import path from 'path';

export async function POST() {
  writeJSON('products.json', []);
  writeJSON('categories.json', []);
  clearHits();
  resetProgress();
  const imgDir = path.join(process.cwd(), 'public', 'images', 'products');
  if (fs.existsSync(imgDir)) {
    fs.rmSync(imgDir, { recursive: true, force: true });
  }
  return NextResponse.json({ success: true });
}