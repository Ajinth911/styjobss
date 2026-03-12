'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [error] = useState('Sign-ups are paused. Please use the demo account below.');
  const router = useRouter();

  const handleLoginRedirect = () => {
    router.push('/login');
  };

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
            Start Your<br />
            AI Journey.
          </h2>

          <div className="space-y-5">
            {[
              'Create your AI-powered profile',
              'Get ranked across 8 dimensions',
              'Match with top global opportunities',
              'Boost your resume instantly',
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
        </div>

        <div className="relative z-10 text-sky-200 text-xs font-medium">© 2026 StyJobs. All rights reserved.</div>
      </div>

      {/* Right side */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-12 lg:p-24">
        <div className="w-full max-w-md text-center">
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Create Account</h1>
            <p className="text-slate-500 font-medium">Join StyJobs today</p>
          </div>

          <div className="p-6 mb-8 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 text-sm font-bold text-left">
            ⚠️ {error}
          </div>

          {/* Demo Credentials Card */}
          <div className="card p-8 mb-8"
            style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '1px solid rgba(14,165,233,0.2)' }}>
            <div className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', boxShadow: '0 8px 20px rgba(14,165,233,0.4), inset 0 1px 0 rgba(255,255,255,0.2)' }}>
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-1">Use Demo Account</h3>
            <p className="text-slate-500 text-sm mb-5 font-medium">Skip registration and try all features instantly</p>
            <div className="bg-white rounded-xl p-4 mb-5 text-left border border-sky-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Credentials</p>
              <p className="text-slate-700 font-bold text-sm">📧 styjobs@gmail.com</p>
              <p className="text-slate-700 font-bold text-sm">🔑 123456</p>
            </div>
            <button
              onClick={handleLoginRedirect}
              className="btn btn-primary w-full h-14 rounded-2xl text-base"
            >
              Sign In With Demo Account
            </button>
          </div>

          <p className="text-slate-500 font-medium">
            Already have an account?{' '}
            <Link href="/login" className="text-sky-500 hover:text-sky-600 font-bold transition-colors">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
