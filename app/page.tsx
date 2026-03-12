import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'StyJobs – AI-Powered Job Matching & ATS Scoring Platform',
  description:
    'StyJobs ranks candidates and jobs using an 8-dimensional AI scoring engine. Upload your resume, get your StyScore, and match with top opportunities instantly.',
  keywords: ['ATS score', 'AI resume analyzer', 'job matching', 'StyJobs', 'career platform', 'resume ranking'],
  openGraph: {
    title: 'StyJobs – Rank. Match. Hire. Smarter.',
    description: 'AI-powered candidate ranking and job matching platform. Get your StyScore today.',
    url: 'https://styjobs.com',
    siteName: 'StyJobs',
    type: 'website',
    images: [{ url: '/logo.png', width: 128, height: 128, alt: 'StyJobs Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StyJobs – AI-Powered Hiring',
    description: 'Rank, Match and Hire smarter with StyJobs AI scoring.',
  },
  robots: { index: true, follow: true },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-sky-mesh text-slate-900 font-sans selection:bg-sky-100 selection:text-sky-900 overflow-x-hidden">

      {/* ─── Navigation ─── */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 bg-sky-400/30 rounded-xl blur-md group-hover:bg-sky-400/50 transition-all" />
              <Image src="/logo.png" alt="StyJobs Logo" width={36} height={36} className="relative w-9 h-9 group-hover:scale-110 transition-transform" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Sty<span className="text-sky-500">Jobs</span>
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-bold text-slate-600 hover:text-sky-600 transition-colors px-4 py-2">
              Sign In
            </Link>
            <Link href="/signup" className="btn btn-primary h-11 px-6 rounded-xl text-sm">
              Get Started Free
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </nav>
        </div>
      </header>

      {/* ─── Hero Section ─── */}
      <main className="pt-20">
        <section className="relative px-6 pt-28 pb-36 overflow-hidden">
          {/* 3D Sphere Decorations */}
          <div className="absolute top-1/4 left-10 w-80 h-80 rounded-full float-slow pointer-events-none"
            style={{ background: 'radial-gradient(circle at 35% 35%, #7dd3fc, #0ea5e9 60%, #0369a1)', boxShadow: '0 40px 80px rgba(14,165,233,0.4), inset -20px -20px 40px rgba(0,0,0,0.15), inset 10px 10px 20px rgba(255,255,255,0.3)', opacity: 0.3 }} />
          <div className="absolute bottom-1/4 right-10 w-56 h-56 rounded-full float pointer-events-none"
            style={{ background: 'radial-gradient(circle at 35% 35%, #bae6fd, #38bdf8 60%, #0ea5e9)', boxShadow: '0 30px 60px rgba(14,165,233,0.35), inset -15px -15px 30px rgba(0,0,0,0.1), inset 8px 8px 15px rgba(255,255,255,0.35)', opacity: 0.25 }} />
          <div className="absolute top-20 right-1/4 w-24 h-24 rounded-full float-delay pointer-events-none"
            style={{ background: 'radial-gradient(circle at 35% 35%, #e0f2fe, #7dd3fc 60%, #38bdf8)', boxShadow: '0 15px 30px rgba(14,165,233,0.3), inset -8px -8px 15px rgba(0,0,0,0.08), inset 4px 4px 10px rgba(255,255,255,0.4)', opacity: 0.5 }} />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sky-600 font-bold text-xs tracking-widest uppercase mb-10 glow-ring animate-bounce-slow">
              <div className="w-2 h-2 rounded-full bg-sky-500 pulse-ring" />
              AI-Powered Hiring Platform
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.05]">
              Rank. Match. Hire.<br />
              <span className="text-gradient">Smarter.</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-14 max-w-2xl mx-auto leading-relaxed font-medium">
              Our AI scoring engine evaluates candidates across 8 dimensions to find the perfect career match — faster than ever before.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup" className="btn btn-primary h-16 px-10 text-base rounded-2xl w-full sm:w-auto text-lg">
                Start Free Today
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/login" className="btn btn-secondary h-16 px-10 text-base rounded-2xl w-full sm:w-auto text-lg">
                Sign In
              </Link>
            </div>

            {/* Demo hint */}
            <p className="mt-6 text-sm text-slate-500 font-medium">
              Try the demo: <span className="font-bold text-sky-600">styjobs@gmail.com</span> / <span className="font-bold text-sky-600">123456</span>
            </p>
          </div>

          {/* Glow background orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full -z-10"
            style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)' }} />
        </section>

        {/* ─── Stats Strip ─── */}
        <section className="py-12 bg-white border-y border-sky-100">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '8,920+', label: 'Resumes Analyzed' },
              { value: '1,245+', label: 'Active Users' },
              { value: '95%', label: 'Match Accuracy' },
              { value: '48', label: 'Top Recruiters' },
            ].map((s, i) => (
              <div key={i} className="group">
                <p className="text-4xl font-extrabold text-sky-500 mb-1 group-hover:scale-110 transition-transform">{s.value}</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── How it Works ─── */}
        <section className="py-28 px-6 bg-sky-mesh">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-600 text-xs font-bold uppercase tracking-widest mb-4">How It Works</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Three Steps to Your Dream Job</h2>
              <p className="text-slate-500 text-lg max-w-xl mx-auto">Powered by artificial intelligence and built for modern careers.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
              {[
                {
                  num: '01',
                  title: 'Create Your Profile',
                  desc: 'Upload your resume and let our AI parse your skills, experience, and potential across 8 key dimensions.',
                  icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
                },
                {
                  num: '02',
                  title: 'Get Your StyScore',
                  desc: 'Receive a comprehensive score with a detailed radar chart breakdown. See exactly where you stand.',
                  icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
                },
                {
                  num: '03',
                  title: 'Match & Apply',
                  desc: 'Get instantly matched with top opportunities and apply with confidence knowing your exact fit score.',
                  icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                },
              ].map((step, i) => (
                <div key={i} className="card p-10 text-center group depth-card bg-white">
                  {/* 3D number badge */}
                  <div className="relative mb-8 inline-flex">
                    <div className="w-20 h-20 rounded-[1.5rem] flex items-center justify-center text-2xl font-extrabold text-sky-600 group-hover:scale-110 transition-transform"
                      style={{ background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', boxShadow: '0 8px 20px rgba(14,165,233,0.2), inset 0 -3px 0 rgba(14,165,233,0.3), inset 0 1px 0 rgba(255,255,255,0.8)' }}>
                      {step.num}
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-sky-500 rounded-full flex items-center justify-center shadow-lg shadow-sky-400/40">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d={step.icon} />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-4 group-hover:text-sky-600 transition-colors">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)' }} />
          {/* 3D orbs inside CTA */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full float-slow pointer-events-none"
            style={{ background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.2), transparent 70%)', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full float pointer-events-none"
            style={{ background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.15), transparent 70%)', transform: 'translate(-30%, 30%)' }} />

          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Ready to Get Your StyScore?</h2>
            <p className="text-sky-100 text-lg mb-10 font-medium">Join thousands of professionals who are landing better jobs faster with AI-powered matching.</p>
            <Link href="/signup" className="inline-flex items-center gap-3 bg-white text-sky-600 font-extrabold px-10 py-5 rounded-2xl text-lg hover:bg-sky-50 transition-all hover:-translate-y-1"
              style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,1)' }}>
              Start For Free
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="py-12 px-6 bg-white border-t border-sky-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="StyJobs Logo" width={28} height={28} className="w-7 h-7" />
            <span className="text-base font-extrabold tracking-tight text-slate-900">
              Sty<span className="text-sky-500">Jobs</span>
            </span>
            <span className="text-slate-400 text-sm ml-2">© 2026. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-slate-500">
            <Link href="#" className="hover:text-sky-500 transition-colors font-medium">Privacy</Link>
            <Link href="#" className="hover:text-sky-500 transition-colors font-medium">Terms</Link>
            <Link href="#" className="hover:text-sky-500 transition-colors font-medium">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
