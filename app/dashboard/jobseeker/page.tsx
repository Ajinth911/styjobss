'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

interface Analysis {
  rawText: string;
  skills: string[];
  experience: string[];
  projects: string[];
  education: string[];
  score: number;
  scoreBreakdown: { category: string; score: number; max: number }[];
  missingSkills: string[];
  recommendedProjects: string[];
  projectUpgrades?: { original: string; upgraded: string }[];
  chartData: { name: string; value: number }[];
}

interface JSearchJob {
  job_id: string;
  job_title: string;
  employer_name: string;
  job_city: string;
  job_state: string;
  job_country: string;
  job_employment_type: string;
  job_description: string;
  job_apply_link: string;
  job_min_salary?: number | null;
  job_max_salary?: number | null;
  job_is_remote?: boolean;
  styjobsFitScore?: number | null;
}

export default function JobSeekerDashboard() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [jobs, setJobs] = useState<JSearchJob[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [analyzing, setAnalyzing] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');
  const [activeMenu, setActiveMenu] = useState('Resume');

  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setUser(data.user);
        else window.location.href = '/login';
      })
      .catch(() => { window.location.href = '/login'; });
  }, []);

  async function handleAnalyze(e: React.FormEvent) {
    if (e) e.preventDefault();
    setError('');
    setAnalyzing(true);
    try {
      const opts: RequestInit = { method: 'POST' };
      if (activeTab === 'paste' && resumeText.trim()) {
        opts.headers = { 'Content-Type': 'application/json' };
        opts.body = JSON.stringify({ text: resumeText.trim(), jobDescription });
      } else if (file) {
        const form = new FormData();
        form.append('file', file);
        if (jobDescription) form.append('jobDescription', jobDescription);
        opts.body = form;
      } else {
        setError('Upload a PDF/TXT or paste resume text.');
        setAnalyzing(false);
        return;
      }
      const res = await fetch('/api/resume/analyze', opts);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Analysis failed');
        setAnalyzing(false);
        return;
      }
      setAnalysis(data.analysis);
      
      if (data.analysis.score >= 70 && data.analysis.skills.length > 0) {
        const primarySkill = data.analysis.skills[0];
        const searchKeywords = `${primarySkill} roles`;
        setSearchQuery(searchKeywords);
        searchExternalJobs(searchKeywords);
      }
    } catch {
      setError('Something went wrong during analysis.');
    } finally {
      setAnalyzing(false);
    }
  }

  async function searchExternalJobs(query: string = searchQuery) {
    if (!query) return;
    setSearching(true);
    try {
       const res = await fetch(`/api/external-jobs?query=${encodeURIComponent(query)}&num_pages=1&date_posted=all`);
       const data = await res.json();
       if (res.ok) {
          setJobs(data.jobs || []);
       }
    } catch {
       // Ignore external API errors gracefully
    } finally {
      setSearching(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin" />
          <p className="text-slate-500 font-medium">Loading Dashboard…</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
    { name: 'Resume', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { name: 'ATS Score', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { name: 'Skills', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { name: 'Projects', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { name: 'Experience', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745V20a2 2 0 002 2h14a2 2 0 002-2v-6.745zM16 8V5a2 2 0 00-2-2H10a2 2 0 00-2 2v3m4 7h.01M9 16h6' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col hidden lg:flex">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image src="/logo.png" alt="StyJobs Logo" width={32} height={32} className="w-8 h-8 group-hover:scale-110 transition-transform" />
            <span className="text-xl font-bold tracking-tight">
              Sty<span className="text-blue-600">Jobs</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                activeMenu === item.name
                  ? 'bg-blue-50 text-blue-600 shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              {item.name}
            </button>
          ))}
          <div className="pt-4 pb-2 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Community</div>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-slate-500 hover:bg-slate-50">
            <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l5 5v11a2 2 0 01-2 2z" />
            </svg>
            Leaderboard
          </button>
        </nav>

        <div className="p-4 mt-auto">
          <div className="p-4 rounded-[2rem] bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                {user.name?.slice(0, 1) || user.email.slice(0, 1).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{user.name || 'User'}</p>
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
          <h2 className="text-lg font-bold text-slate-900">Resume Analyzer</h2>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-100 relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-600 rounded-full border-2 border-white" />
            </button>
            <div className="w-10 h-10 rounded-[1rem] bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
              {user.name?.slice(0, 1) || 'A'}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Resume Analyzer</h1>
              <p className="text-slate-500">
                Upload your resume <span className="mx-2 opacity-50">→</span> get your CareerScore <span className="mx-2 opacity-50">→</span> auto-matched jobs + project upgrades.
              </p>
            </div>

            {/* Analyzer Tool */}
            <div className="card mb-12 overflow-hidden">
              <div className="flex border-b border-slate-50">
                <button
                  onClick={() => setActiveTab('paste')}
                  className={`flex-1 flex items-center justify-center gap-2 py-5 text-sm font-bold transition-all ${
                    activeTab === 'paste' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Paste Resume Text
                  <span className="ml-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] uppercase">Recommended</span>
                </button>
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`flex-1 flex items-center justify-center gap-2 py-5 text-sm font-bold transition-all ${
                    activeTab === 'upload' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Upload PDF / TXT
                </button>
              </div>

              <div className="p-8">
                {activeTab === 'upload' ? (
                  <div className="relative group">
                    <div className={`border-2 border-dashed rounded-[2rem] p-12 text-center transition-all ${file ? 'border-blue-600 bg-blue-50/20' : 'border-slate-200 hover:border-blue-300 bg-slate-50/50'}`}>
                      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {file ? file.name : "Drop your resume here or click to browse"}
                      </h3>
                      <p className="text-slate-400 text-sm mb-8">PDF or TXT • If PDF fails, use Paste tab instead</p>
                      
                      <label className="btn btn-primary cursor-pointer h-14 rounded-2xl px-12 group-hover:scale-105 transition-transform active:scale-95">
                        Choose File
                        <input
                          type="file"
                          accept=".pdf,.txt"
                          onChange={(e) => setFile(e.target.files?.[0] || null)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume text here…"
                    className="input min-h-[300px] resize-none p-6"
                  />
                )}

                <div className="mt-8 flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <label className="label ml-0 mb-3">Target Job Description (Optional)</label>
                    <textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="Paste a job description to match against…"
                      className="input min-h-[120px] resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="mt-6 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
                    {error}
                  </div>
                )}

                <button
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  className="btn btn-primary w-full h-16 mt-8 rounded-2xl text-lg shadow-2xl shadow-blue-600/20"
                >
                  {analyzing ? (
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing Your Career...
                    </div>
                  ) : (
                    "Analyze Resume"
                  )}
                </button>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="card p-8 bg-white/50 border-none shadow-none">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">1. Upload Resume</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Drop your PDF or TXT. We extract text locally in your browser and prepare it for analysis.
                </p>
              </div>
              <div className="card p-8 bg-white/50 border-none shadow-none">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">2. AI Scores It</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Llama 3.1 analyzes 7 career dimensions and computes your CareerScore with extreme precision.
                </p>
              </div>
              <div className="card p-8 bg-white/50 border-none shadow-none">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745V20a2 2 0 002 2h14a2 2 0 002-2v-6.745z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">3. Auto-Match Jobs</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Score &gt;= 70? We instantly search live jobs matching your target role + suggest project upgrades.
                </p>
              </div>
            </div>

            {/* Results Section */}
            {analysis && (
              <div className="space-y-12 pb-20 animate-fade-in">
                {/* Score Summary */}
                <div className="card p-10 flex flex-col md:flex-row items-center gap-10 bg-gradient-to-br from-blue-600 to-blue-700 text-white border-none shadow-2xl shadow-blue-600/20">
                  <div className="relative w-40 h-40 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                      <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="8" strokeDasharray={283} strokeDashoffset={283 - (283 * analysis.score) / 100} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-extrabold">{analysis.score}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">Career Score</span>
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-extrabold mb-4">Analysis Complete!</h2>
                    <p className="text-blue-100 text-lg leading-relaxed mb-6">
                      {analysis.score >= 80
                        ? "Your resume is in the top 2% of applicants. You're ready to dominate the job market."
                        : analysis.score >= 50
                        ? "You have a solid foundation. Focused improvements in skills and projects will skyrocket your score."
                        : "Focus on adding core skills and quantifying your achievements to pass ATS filters."}
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                      <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-sm font-bold">
                         {analysis.skills.length} Skills Detected
                      </div>
                      <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-sm font-bold">
                         {analysis.projects.length} Projects Identified
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="card p-8">
                    <h3 className="text-lg font-bold mb-8">Score Breakdown</h3>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={analysis.scoreBreakdown} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="8 8" stroke="#f1f5f9" vertical={false} />
                          <XAxis dataKey="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} />
                          <YAxis domain={[0, 40]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                          <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }} />
                          <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 8, 8]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="card p-8 text-center">
                    <h3 className="text-lg font-bold mb-8 text-left">Resume Visualization</h3>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={analysis.chartData}>
                          <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                          <PolarAngleAxis dataKey="name" tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b' }} />
                          <PolarRadiusAxis angle={90} domain={[0, 40]} tick={false} axisLine={false} />
                          <Radar name="Score" dataKey="value" stroke="#3b82f6" strokeWidth={3} fill="#3b82f6" fillOpacity={0.15} />
                          <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Project Upgrades */}
                {analysis.projectUpgrades && analysis.projectUpgrades.length > 0 && (
                  <div className="card p-10 border-none bg-blue-50/30">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h2 className="text-xl font-bold">Targeted Project Upgrades</h2>
                        <p className="text-slate-500 text-sm">Boost your score by enhancing these key areas</p>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      {analysis.projectUpgrades.map((upgrade, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-[2rem] border border-blue-100/50 shadow-sm transition-all hover:shadow-md">
                          <div className="flex items-start gap-4">
                            <div className="mt-1 w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-[10px] shrink-0">
                               {idx + 1}
                            </div>
                            <div className="space-y-4">
                              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest italic opacity-50 underline decoration-slate-200 decoration-2 underline-offset-4">Original Project</p>
                              <p className="text-slate-700 text-sm font-medium leading-relaxed">{upgrade.original}</p>
                              <div className="h-px bg-slate-50" />
                              <p className="text-blue-600 text-xs font-bold uppercase tracking-widest">Recommended Upgrade</p>
                              <p className="text-blue-900 text-sm font-bold leading-relaxed">{upgrade.upgraded}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* External Jobs */}
                <div id="jobs-section" className="pt-8">
                  <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">Exclusive Job Matches</h2>
                      <p className="text-slate-500">Live roles matched instantly to your detected skillset.</p>
                    </div>
                    <div className="flex gap-3">
                      <input 
                        type="text" 
                        placeholder="Search another role..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input h-12 w-64 md:w-80"
                        onKeyDown={(e) => { if(e.key === 'Enter') searchExternalJobs() }}
                      />
                      <button 
                        onClick={() => searchExternalJobs()} 
                        disabled={searching}
                        className="btn btn-primary h-12 rounded-xl whitespace-nowrap"
                      >
                        {searching ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Search'}
                      </button>
                    </div>
                  </div>

                  {jobs.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-6">
                      {jobs.map(job => (
                        <div key={job.job_id} className="card p-6 flex flex-col gap-6 hover:border-blue-300 transition-all group">
                          <div className="flex justify-between items-start gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-bold text-lg text-slate-900 truncate group-hover:text-blue-600 transition-colors uppercase tracking-tight">{job.job_title}</h3>
                              <p className="text-slate-500 text-sm font-medium mb-4 truncate">{job.employer_name} · {job.job_city ? job.job_city + ', ' : ''}{job.job_country}</p>
                              
                              <div className="flex flex-wrap gap-2">
                                {job.job_is_remote && <span className="chip bg-blue-50 text-blue-600 border-none">Remote</span>}
                                {job.job_employment_type && <span className="chip bg-slate-50 text-slate-600 border-none">{job.job_employment_type}</span>}
                                {job.styjobsFitScore != null && (
                                  <span className="chip bg-emerald-50 text-emerald-600 border-none font-bold">
                                    {Math.round(job.styjobsFitScore)}% Career Fit
                                  </span>
                                )}
                              </div>
                            </div>
                            {job.job_min_salary && (
                              <div className="text-right">
                                <div className="text-sm font-bold text-slate-900">${Math.round(job.job_min_salary/1000)}k+</div>
                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Salary Est.</div>
                              </div>
                            )}
                          </div>
                          
                          <a 
                            href={job.job_apply_link} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="btn btn-secondary w-full h-12 rounded-xl group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all flex items-center justify-center gap-2"
                          >
                            Apply Now
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="card p-20 text-center bg-white/50 border-none shadow-none">
                       <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6">
                         <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                         </svg>
                       </div>
                       <p className="text-slate-400 font-medium italic">No jobs matched yet. Try analyzing your resume first.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
