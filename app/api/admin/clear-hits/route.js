import { NextResponse } from 'next/server';
import { clearHits } from '@/lib/data';

export async function POST() {
  try {
    clearHits();
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}