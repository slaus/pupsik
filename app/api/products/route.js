import { NextResponse } from 'next/server';
import { readProducts, readHits } from '@/lib/data';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const brand = searchParams.get('brand');
  const q = searchParams.get('q');
  const sort = searchParams.get('sort') || 'name';
  const order = searchParams.get('order') || 'asc';
  const hits = readHits();

  let products = readProducts();

  // Filter by category
  if (category) {
    products = products.filter(p => p.categoryId === category);
  }
  if (brand) {
    products = products.filter(p => p.brend.toLowerCase() === brand.toLowerCase());
  }
  if (q) {
    const query = q.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.brend.toLowerCase().includes(query)
    );
  }

  // Add hit count
  products = products.map(p => ({
    ...p,
    hitCount: hits[p.id] || 0,
  }));

  // Sort
  switch (sort) {
    case 'price':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'name':
      products.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'oldprice': // actions (has oldprice)
      products.sort((a, b) => (a.oldprice ? 1 : 0) - (b.oldprice ? 1 : 0));
      break;
    case 'hits':
      products.sort((a, b) => b.hitCount - a.hitCount);
      break;
    default:
      break;
  }

  if (order === 'desc') products.reverse();

  return NextResponse.json(products);
}