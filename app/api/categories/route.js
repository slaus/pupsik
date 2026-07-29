import { NextResponse } from 'next/server';
import { readCategories } from '@/lib/data';

export async function GET() {
  const categories = readCategories();
  return NextResponse.json(categories);
}