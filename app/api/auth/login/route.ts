import { NextRequest, NextResponse } from 'next/server';
import { createToken } from '@/lib/auth';

// Dummy credentials — replace with real auth when ready
const DUMMY_USER = {
  id: 'dummy-user-001',
  email: 'styjobs@gmail.com',
  name: 'StyJobs User',
  role: 'jobseeker' as const,
};

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // Dummy auth check
    const emailMatch = email.trim().toLowerCase() === 'styjobs@gmail.com';
    const passMatch = password === '123456';

    if (!emailMatch || !passMatch) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const token = await createToken({
      userId: DUMMY_USER.id,
      email: DUMMY_USER.email,
      role: DUMMY_USER.role,
    });

    const res = NextResponse.json({
      user: { id: DUMMY_USER.id, email: DUMMY_USER.email, name: DUMMY_USER.name, role: DUMMY_USER.role },
    });

    res.cookies.set('auth', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return res;
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}
