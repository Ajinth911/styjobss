import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://styjobs.com'),
  title: {
    default: 'StyJobs – AI-Powered Job Matching & ATS Scoring',
    template: '%s | StyJobs',
  },
  description:
    'StyJobs uses AI to rank resumes and match candidates with jobs using an 8-dimensional scoring engine. Upload your resume, get your StyScore, and land your dream job.',
  keywords: [
    'ATS score',
    'AI resume analyzer',
    'job matching',
    'StyJobs',
    'career platform',
    'resume ranking',
    'AI hiring',
    'job seeker tools',
  ],
  authors: [{ name: 'StyJobs', url: 'https://styjobs.com' }],
  creator: 'StyJobs',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://styjobs.com',
    siteName: 'StyJobs',
    title: 'StyJobs – Rank. Match. Hire. Smarter.',
    description: 'AI-powered candidate ranking and job matching. Get your StyScore today.',
    images: [{ url: '/logo.png', width: 128, height: 128, alt: 'StyJobs Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StyJobs – AI Hiring Platform',
    description: 'Rank, Match and Hire smarter with StyJobs AI scoring.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased min-h-screen bg-sky-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
