import { generateRssFeed } from '@/lib/feed';
import { NextResponse } from 'next/server';

export async function GET() {
  const feed = await generateRssFeed();
  return new NextResponse(feed, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
