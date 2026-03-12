import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getResumes, saveResumes } from '@/lib/db';
import { randomUUID } from 'crypto';
import type { ResumeAnalysis } from '@/lib/db';

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { fileName, analysis, jobDescription } = await req.json();
    if (!analysis || typeof analysis.score !== 'number') {
      return NextResponse.json({ error: 'Invalid analysis data' }, { status: 400 });
    }

    const resumes = await getResumes();
    const resume = {
      id: randomUUID(),
      userId: session.userId,
      fileName: fileName || 'resume.pdf',
      analysis: analysis as ResumeAnalysis,
      jobDescription: jobDescription || undefined,
      createdAt: new Date().toISOString(),
    };
    resumes.push(resume);
    await saveResumes(resumes);
    return NextResponse.json({ id: resume.id, createdAt: resume.createdAt });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Save failed' }, { status: 500 });
  }
}
