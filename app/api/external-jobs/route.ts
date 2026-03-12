import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { searchJobsAPI, JSearchQuery } from '@/lib/jsearch';

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const query = req.nextUrl.searchParams.get('query');
  if (!query) {
    return NextResponse.json({ error: 'Missing query parameter' }, { status: 400 });
  }

  const params: JSearchQuery = { query };

  const page = req.nextUrl.searchParams.get('page');
  if (page) params.page = parseInt(page, 10);

  const num_pages = req.nextUrl.searchParams.get('num_pages');
  if (num_pages) params.num_pages = parseInt(num_pages, 10);

  const remote = req.nextUrl.searchParams.get('remote_jobs_only');
  if (remote === 'true') params.remote_jobs_only = true;

  const date_posted = req.nextUrl.searchParams.get('date_posted') as any;
  if (date_posted) params.date_posted = date_posted;

  const emp_types = req.nextUrl.searchParams.get('employment_types');
  if (emp_types) params.employment_types = emp_types;

  try {
    const jobs = await searchJobsAPI(params);

    // Return jobs directly — resume-fit scoring removed to avoid DB dependency
    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('Failed fetching external jobs:', error);
    return NextResponse.json({ error: 'Error fetching jobs' }, { status: 500 });
  }
}
