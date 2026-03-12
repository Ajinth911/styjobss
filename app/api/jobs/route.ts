import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getBestMatchingJobs } from '@/lib/jobs';
import { recordJobMatches } from '@/lib/db';

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const skills = req.nextUrl.searchParams.get('skills');
  const list = skills ? skills.split(',').map((s) => s.trim()).filter(Boolean) : [];
  const jobs = getBestMatchingJobs(list, 80);
  try {
    await recordJobMatches(
      session.userId,
      jobs.map((j) => ({
        jobId: j.id,
        jobTitle: j.title,
        company: j.company,
        location: j.location,
        type: j.type,
        matchScore: j.matchScore,
      }))
    );
  } catch (e) {
    console.error('Failed to record job matches:', e);
  }
  return NextResponse.json({ jobs });
}
