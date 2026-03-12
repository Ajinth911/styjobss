import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';

const DUMMY_USER = {
  id: 'dummy-user-001',
  email: 'styjobs@gmail.com',
  name: 'StyJobs User',
  role: 'jobseeker',
};

export async function GET() {
  const session = await getSession();
  if (!session) {
    const res = NextResponse.json({ user: null }, { status: 401 });
    res.cookies.delete('auth');
    return res;
  }

  // Return the dummy user based on session
  return NextResponse.json({
    user: {
      id: session.userId,
      email: session.email,
      name: DUMMY_USER.name,
      role: session.role || 'jobseeker',
    },
  });
}
