'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardRouter() {
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        if (!data.user) {
          window.location.href = '/login';
          return;
        }
        
        if (data.user.role === 'recruiter') {
          router.push('/dashboard/recruiter');
        } else if (data.user.role === 'admin') {
           router.push('/dashboard/admin');
        } else {
           // Default to Job Seeker view
           router.push('/dashboard/jobseeker');
        }
      })
      .catch(() => { window.location.href = '/login'; });
  }, [router]);

  return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading your dashboard...</div>;
}
