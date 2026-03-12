'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [user, setUser] = useState<{ name: string; email: string; role: string } | null>(null);
  const [activeMenu, setActiveMenu] = useState('Overview');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.user && data.user.role === 'admin') setUser(data.user);
        else window.location.href = '/login';
      })
      .catch(() => { window.location.href = '/login'; });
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
          <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-slate-500 font-medium">Authenticating Admin Access…</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: 'Overview', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { name: 'Users', icon: 'M12 4.354l1.1 interface-2.146-2.146-2.147 2.146.593 2.147-2.146-2.147 1.146 1.146 interface-1.414 1.414 1.586-1.586a2 2 0 00-2.828 0L7 10.172V13h2.828l9.9-9.9zM2 13v1h1v-1H2zm18-9h-1V3h1v1zm-7 11v1h1v-1h-1z' },
    { name: 'Algorithms', icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { name: 'Analytics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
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
              Sty<span className="text-indigo-600">Jobs</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          <div className="px-4 mb-4">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin Control</span>
          </div>
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                activeMenu === item.name
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon || 'M12 6v6m0 0v6m0-6h6m-6 0H6'} />
              </svg>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <div className="p-4 rounded-[2rem] bg-indigo-50/50 border border-indigo-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                {user.name[0]?.toUpperCase() || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                <p className="text-[10px] text-slate-500 truncate">Superuser Account</p>
              </div>
            </div>
            <button onClick={handleLogout} className="w-full mt-4 py-2 text-xs font-bold text-slate-400 hover:text-red-500 transition-colors">
              End Session
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-slate-900">Platform Control Center</h2>
            <span className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider border border-indigo-100/50">Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[10px] font-bold uppercase tracking-wider">System Live</span>
            </div>
            <div className="w-px h-8 bg-slate-100 mx-2" />
            <div className="flex items-center gap-3">
               <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900">{user.name}</p>
                  <p className="text-[10px] font-medium text-slate-400">Root Access</p>
               </div>
               <div className="w-10 h-10 rounded-[1rem] bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                 {user.name[0]?.toUpperCase() || 'A'}
               </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-6xl mx-auto">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
               {[
                 { label: 'Total Users', value: '1,245', trend: '↑ 12% this week', color: 'text-blue-600', bg: 'bg-blue-50' },
                 { label: 'Active Recruiters', value: '48', trend: '↑ 3 new requests', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                 { label: 'Resumes Parsed', value: '8,920', trend: 'AI Core active', color: 'text-indigo-600', bg: 'bg-indigo-50' },
                 { label: 'API Health', value: '99.8%', trend: '12ms avg latency', color: 'text-rose-600', bg: 'bg-rose-50' },
               ].map((metric, i) => (
                 <div key={i} className="card p-6 bg-white flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{metric.label}</p>
                      <p className="text-3xl font-extrabold text-slate-900">{metric.value}</p>
                    </div>
                    <div className={`mt-4 inline-flex items-center px-2.5 py-1 rounded-lg ${metric.bg} ${metric.color} text-[10px] font-bold`}>
                       {metric.trend}
                    </div>
                 </div>
               ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-8">
                  <div className="card p-8 bg-white">
                    <div className="flex items-center justify-between mb-8">
                       <h2 className="text-xl font-bold text-slate-900 font-sans tracking-tight">Recent Platform Activity</h2>
                       <button className="text-xs font-bold text-indigo-600 hover:underline">View All Logs</button>
                    </div>
                    <div className="space-y-4">
                      {[
                        { action: 'New Candidate Registered', user: 'johndoe@email.com', time: '2 mins ago', color: 'bg-emerald-500' },
                        { action: 'Job Posted', user: 'Amazon Web Services', time: '14 mins ago', color: 'bg-blue-500' },
                        { action: 'ATS Scoring Algorithm Updated', user: 'system', time: '1 hour ago', color: 'bg-indigo-500' },
                        { action: 'JSearch API quota alert', user: 'system', time: '3 hours ago', color: 'bg-amber-500' },
                      ].map((log, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 border border-slate-100 rounded-2xl group hover:bg-white hover:border-slate-200 hover:shadow-sm transition-all">
                          <div className="flex items-center gap-4">
                            <div className={`w-2 h-2 rounded-full ${log.color} shadow-lg shadow-current/20`}></div>
                            <div>
                              <p className="text-slate-900 font-bold text-sm group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{log.action}</p>
                              <p className="text-slate-400 text-xs font-medium">{log.user}</p>
                            </div>
                          </div>
                          <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">{log.time}</div>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>

               <div className="space-y-8">
                  <div className="card p-8 text-center bg-white">
                      <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-900 mb-2">ATS AI Engine</h3>
                      <p className="text-slate-500 text-sm mb-8 leading-relaxed font-sans">
                        Fine-tune global scoring parameters including skill weighting and experience relevance formulas.
                      </p>
                      <button className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 transition-all active:scale-95">
                         Configure Algorithm
                      </button>
                  </div>

                  <div className="card p-8 bg-slate-900 text-white border-none overflow-hidden relative group">
                     <div className="relative z-10">
                        <h4 className="text-lg font-bold mb-1">System Health</h4>
                        <p className="text-slate-400 text-xs mb-6 font-medium">Infrastructure status overview</p>
                        
                        <div className="space-y-4">
                           <div className="flex items-center justify-between">
                              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Database</span>
                              <span className="text-xs font-bold text-emerald-500">OPTIMAL</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Core AI</span>
                              <span className="text-xs font-bold text-emerald-500">STABLE</span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Search API</span>
                              <span className="text-xs font-bold text-amber-500">WARNING (82% Quota)</span>
                           </div>
                        </div>
                     </div>
                     <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-indigo-500/20 transition-all pointer-events-none" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
