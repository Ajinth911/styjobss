import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getTopJobMatches } from '@/lib/db';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const rows = await getTopJobMatches(10);
  return NextResponse.json({ rows });
}

