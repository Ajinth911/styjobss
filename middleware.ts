import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicPaths = ['/login', '/signup'];

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isPublic = publicPaths.some((p) => path === p || path.startsWith(p + '/'));
  const authCookie = req.cookies.get('auth')?.value;

  if (isPublic && authCookie && (path === '/login' || path === '/signup')) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }
  if (!isPublic && !authCookie && path.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Soft enforce recruiter dashboard vs jobseeker dashboard logic based on rough path detection.
  if (!isPublic && authCookie && path.startsWith('/dashboard')) {
    try {
      // Very basic b64 decode of jwt payload (edge runtime friendly instead of importing jose)
      const payloadB64 = authCookie.split('.')[1];
      const payloadStr = Buffer.from(payloadB64, 'base64').toString('utf8');
      const payload = JSON.parse(payloadStr);

      if (payload.role === 'recruiter' && path === '/dashboard') {
        return NextResponse.redirect(new URL('/dashboard/recruiter', req.url));
      } else if (payload.role === 'jobseeker' && path.startsWith('/dashboard/recruiter')) {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    } catch {
       // fallback
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};
