'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' }}>

      {/* Left side — 3D Branding */}
      <div className="md:w-[45%] lg:w-[42%] p-8 md:p-14 lg:p-20 flex flex-col justify-between relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 60%, #0369a1 100%)' }}>

        {/* 3D Sphere decorations */}
        <div className="absolute top-10 right-10 w-48 h-48 rounded-full pointer-events-none float-slow"
          style={{ background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.4), rgba(255,255,255,0.05) 70%)', boxShadow: 'inset -15px -15px 30px rgba(0,0,0,0.1), inset 8px 8px 15px rgba(255,255,255,0.3)' }} />
        <div className="absolute bottom-20 left-5 w-32 h-32 rounded-full pointer-events-none float"
          style={{ background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.3), rgba(255,255,255,0.03) 70%)', boxShadow: 'inset -10px -10px 20px rgba(0,0,0,0.08), inset 5px 5px 10px rgba(255,255,255,0.25)' }} />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5 group mb-16">
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 rounded-xl blur-sm" />
              <Image src="/logo.png" alt="StyJobs Logo" width={44} height={44} className="relative w-11 h-11 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold tracking-tight text-white">StyJobs</span>
              <span className="text-sky-200 text-[10px] font-bold tracking-widest uppercase">AI-Powered Hiring</span>
            </div>
          </Link>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-[1.15] mb-10">
            Discover Your<br />
            Perfect Match.
          </h2>

          <div className="space-y-5">
            {[
              'AI-powered candidate ranking',
              'Smart job matching engine',
              'Built for recruiters & candidates',
              'ATS-ready scoring system',
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(255,255,255,0.15)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3), 0 4px 8px rgba(0,0,0,0.1)' }}>
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sky-100 font-medium text-sm">{feature}</span>
              </div>
            ))}
          </div>

          {/* Demo hint */}
          <div className="mt-10 p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-2">Demo Account</p>
            <p className="text-sky-100 text-sm font-medium">📧 styjobs@gmail.com</p>
            <p className="text-sky-100 text-sm font-medium">🔑 123456</p>
          </div>
        </div>

        <div className="relative z-10 text-sky-200 text-xs font-medium">© 2026 StyJobs. All rights reserved.</div>
      </div>

      {/* Right side — Form */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-12 lg:p-24">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome back!</h1>
            <p className="text-slate-500 font-medium">Sign in to your StyJobs account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold">
                {error}
              </div>
            )}

            <div>
              <label className="label">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input"
                placeholder="styjobs@gmail.com"
                autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5 ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <Link href="#" className="text-xs font-bold text-sky-500 hover:text-sky-600">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input pr-12"
                  placeholder="••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-500 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.046m4.577-3.276A10.004 10.004 0 0112 5c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21m-6.375-6.375L3 3" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full h-14 rounded-2xl text-base"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in…
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>
                  Sign In
                </div>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-slate-500 font-medium">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-sky-500 hover:text-sky-600 font-bold transition-colors">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
