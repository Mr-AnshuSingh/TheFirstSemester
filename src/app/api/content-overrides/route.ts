import { NextResponse } from 'next/server';
import { getPublishedOverridesMap } from '@/lib/contentOverrides';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const overrides = await getPublishedOverridesMap();
  return NextResponse.json(
    { ok: true, overrides },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=60',
      },
    }
  );
}
