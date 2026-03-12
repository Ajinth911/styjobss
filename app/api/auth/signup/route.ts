import { NextRequest, NextResponse } from 'next/server';

// Signup is disabled with dummy auth — redirect users to login
export async function POST(req: NextRequest) {
  return NextResponse.json(
    {
      error: 'Registration is currently closed. Please use the demo account: styjobs@gmail.com / 123456',
    },
    { status: 403 }
  );
}
