import { NextResponse } from 'next/server';
import { readSiteSettings, writeSiteSettings } from '@/lib/data';

export async function GET() {
  const settings = readSiteSettings();
  return NextResponse.json({ enabled: settings.siteEnabled });
}

export async function POST(request) {
  const { enabled } = await request.json();
  writeSiteSettings({ siteEnabled: enabled });
  return NextResponse.json({ success: true });
}