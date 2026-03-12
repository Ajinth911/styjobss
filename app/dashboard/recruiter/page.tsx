'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function RecruiterDashboard() {
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [activeMenu, setActiveMenu] = useState('Candidates');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.user && data.user.role === 'recruiter') setUser(data.user);
        else window.location.href = '/login';
      })
      .catch(() => window.location.href = '/login');
  }, [router]);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-600/20 border-t-emerald-600 rounded-full animate-spin" />
          <p className="text-slate-500 font-medium">Loading Recruiter Portal…</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Jobs', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { name: 'Candidates', icon: 'M17 20h5v-2a3 3 0 00-3-3h-5.343L11 13m0 0l2.828-2.828A4 4 0 0116 11V7a4 4 0 00-8 0v4a4 4 0 01.172 2.828L11 13z' },
    { name: 'Interviews', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v12a2 2 0 002 2z' },
    { name: 'Messages', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
    { name: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col hidden lg:flex">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image src="/logo.png" alt="StyJobs Logo" width={32} height={32} className="w-8 h-8 group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold tracking-tight">
              Sty<span className="text-emerald-600">Jobs</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                activeMenu === item.name
                  ? 'bg-emerald-50 text-emerald-600 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="p-4 rounded-[2rem] bg-emerald-50/50 border border-emerald-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                {user.name[0]?.toUpperCase() || 'R'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="w-full mt-4 py-2 text-xs font-bold text-slate-400 hover:text-red-500 transition-colors">
              Log out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-slate-900">Recruiter Portal</h2>
            <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider">Verified</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 h-11 px-6 rounded-xl text-sm whitespace-nowrap">
              Post New Job
            </button>
            <div className="w-px h-8 bg-slate-100 mx-2" />
            <div className="w-10 h-10 rounded-[1rem] bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
              {user.name[0]?.toUpperCase() || 'R'}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Applicant Tracking System</h1>
                <p className="text-slate-500">Review and manage candidates parsed by the StyJobs AI engine.</p>
              </div>
              <div className="flex gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-slate-900">42</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Applicants</p>
                </div>
                <div className="w-px h-10 bg-slate-100" />
                <div className="text-right">
                  <p className="text-2xl font-bold text-emerald-600">14</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">High Match</p>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                 {/* Candidate Cards */}
                 <div className="card p-8 group hover:border-emerald-200 transition-all cursor-pointer bg-white">
                   <div className="flex items-start gap-6">
                     <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-xl font-bold text-slate-400 shrink-0 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                       RC
                     </div>
                     <div className="flex-1 min-w-0">
                       <div className="flex justify-between items-start gap-4 mb-2">
                         <div>
                           <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">Richard Candidate</h3>
                           <p className="text-slate-500 font-medium text-sm">Applied for: <span className="text-slate-900">Senior Frontend Developer</span></p>
                         </div>
                         <div className="px-4 py-2 rounded-2xl bg-emerald-50 text-emerald-600 flex flex-col items-center justify-center border border-emerald-100/50">
                           <span className="text-xl font-extrabold leading-none">92%</span>
                           <span className="text-[9px] font-bold uppercase tracking-wider mt-1">Match</span>
                         </div>
                       </div>
                       
                       <div className="flex flex-wrap gap-2 mt-4">
                         <span className="chip bg-slate-50 text-slate-600 border-none font-bold">React</span>
                         <span className="chip bg-slate-50 text-slate-600 border-none font-bold">TypeScript</span>
                         <span className="chip bg-slate-50 text-slate-600 border-none font-bold">Node.js</span>
                         <span className="chip bg-slate-50 text-slate-600 border-none font-bold">AWS</span>
                       </div>

                       <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                         <div className="flex gap-4">
                           <button className="btn bg-emerald-600 text-white hover:bg-emerald-700 px-6 h-11 rounded-xl shadow-lg shadow-emerald-600/20">
                             Approve
                           </button>
                           <button className="btn btn-secondary h-11 px-6 rounded-xl">
                             Reject
                           </button>
                         </div>
                         <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Applied 2h ago</p>
                       </div>
                     </div>
                   </div>
                 </div>

                 <div className="card p-8 group hover:border-amber-200 transition-all cursor-pointer bg-white">
                   <div className="flex items-start gap-6">
                     <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-xl font-bold text-slate-400 shrink-0 transition-colors">
                       AM
                     </div>
                     <div className="flex-1 min-w-0">
                       <div className="flex justify-between items-start gap-4 mb-2">
                         <div>
                           <h3 className="text-xl font-bold text-slate-900 transition-colors">Alice Morgan</h3>
                           <p className="text-slate-500 font-medium text-sm">Applied for: <span className="text-slate-900">Backend Engineer</span></p>
                         </div>
                         <div className="px-4 py-2 rounded-2xl bg-amber-50 text-amber-600 flex flex-col items-center justify-center border border-amber-100/50">
                           <span className="text-xl font-extrabold leading-none">74%</span>
                           <span className="text-[9px] font-bold uppercase tracking-wider mt-1">Match</span>
                         </div>
                       </div>
                       
                       <p className="mt-4 text-sm text-slate-500 leading-relaxed font-medium">
                         <span className="text-amber-600 font-bold mr-2">!</span> Missing requested skills: <span className="text-slate-900">GraphQL, MongoDB Pipeline</span>
                       </p>

                       <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                         <button className="btn btn-secondary h-11 px-6 rounded-xl hover:border-amber-200">
                           View Details
                         </button>
                         <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Applied 5h ago</p>
                       </div>
                     </div>
                   </div>
                 </div>
              </div>

              <div className="space-y-8">
                <div className="card p-8 bg-emerald-600 text-white border-none shadow-2xl shadow-emerald-600/20">
                  <h2 className="text-xl font-extrabold mb-2">Hire Smarter</h2>
                  <p className="text-emerald-100 text-sm mb-8 leading-relaxed">
                    Evaluate candidates using our 8-dimensional scoring system. Find the top 1% instantly.
                  </p>
                  <button className="w-full h-12 bg-white text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-colors">
                    Create Job Post
                  </button>
                </div>

                <div className="card p-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 font-sans">Pipeline Health</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                        <span>Applicants</span>
                        <span className="text-slate-900">42</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[100%] rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                        <span>High Match</span>
                        <span className="text-emerald-600">33%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[33%] rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                        <span>Interview Ratio</span>
                        <span className="text-purple-600">12%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 w-[12%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
