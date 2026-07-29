import { NextResponse } from 'next/server';
import { readProgress, readProducts, readCategories } from '@/lib/data';

export async function GET() {
  const progressData = readProgress();
  const products = readProducts();
  const categories = readCategories();
  return NextResponse.json({
    progress: progressData.progress || 0,
    totalProducts: products.length,
    totalCategories: categories.length,
    status: progressData.status || 'Немає даних',
  });
}