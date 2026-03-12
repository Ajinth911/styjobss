export interface JSearchQuery {
  query: string;
  page?: number;
  num_pages?: number;
  date_posted?: 'all' | 'today' | '3days' | 'week' | 'month';
  remote_jobs_only?: boolean;
  employment_types?: string; // e.g. 'FULLTIME,CONTRACTOR,PARTTIME'
}

export interface JSearchJob {
  job_id: string;
  job_title: string;
  employer_name: string;
  job_city: string;
  job_state: string;
  job_country: string;
  job_employment_type: string;
  job_description: string;
  job_apply_link: string;
  job_posted_at_datetime_utc: string;
  job_min_salary: number | null;
  job_max_salary: number | null;
  job_is_remote: boolean;
}

export async function searchJobsAPI(params: JSearchQuery): Promise<JSearchJob[]> {
  const apiKey = process.env.JSEARCH_API_KEY;
  
  if (!apiKey) {
    // Return mock data for development if no key is provided.
    console.warn("JSEARCH_API_KEY is not set. Returning mock job data.");
    return generateMockJobs(params.query);
  }

  const url = new URL('https://jsearch.p.rapidapi.com/search');
  url.searchParams.append('query', params.query);
  if (params.page) url.searchParams.append('page', params.page.toString());
  if (params.num_pages) url.searchParams.append('num_pages', params.num_pages.toString());
  if (params.date_posted) url.searchParams.append('date_posted', params.date_posted);
  
  // Convert boolean to string expected by API if true
  if (params.remote_jobs_only) {
    url.searchParams.append('remote_jobs_only', 'true');
  } else {
    url.searchParams.append('remote_jobs_only', 'false');
  }

  if (params.employment_types) {
     url.searchParams.append('employment_types', params.employment_types);
  }

  try {
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'x-rapidapi-key': apiKey,
        'x-rapidapi-host': 'jsearch.p.rapidapi.com',
      },
    });

    if (!response.ok) {
      console.error('JSearch API error status:', response.status);
      return [];
    }

    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('JSearch fetch exception:', error);
    return [];
  }
}


function generateMockJobs(query: string): JSearchJob[] {
  const topics = query.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  const mainTopic = topics[0] || 'Software Engineer';
  
  return [
    {
      job_id: `mock-1-${Date.now()}`,
      job_title: `Senior ${mainTopic}`,
      employer_name: 'Tech Innovations Inc.',
      job_city: 'San Francisco',
      job_state: 'CA',
      job_country: 'US',
      job_employment_type: 'FULLTIME',
      job_description: `We are looking for a Senior ${mainTopic} with at least 5 years of experience building highly scalable systems using React and Node.js. Requirements include experience with cloud systems (AWS/GCP), strong understanding of algorithms, and good communication skills.`,
      job_apply_link: 'https://example.com/apply/1',
      job_posted_at_datetime_utc: new Date().toISOString(),
      job_min_salary: 130000,
      job_max_salary: 180000,
      job_is_remote: true,
    },
    {
      job_id: `mock-2-${Date.now()}`,
      job_title: `${mainTopic} Developer`,
      employer_name: 'Startup XYZ',
      job_city: 'New York',
      job_state: 'NY',
      job_country: 'US',
      job_employment_type: 'FULLTIME',
      job_description: `Join us as a ${mainTopic} developer! We use Python and TypeScript. You should be familiar with modern frontend frameowrks like Vue or React, and know your way around Postgres.`,
      job_apply_link: 'https://example.com/apply/2',
      job_posted_at_datetime_utc: new Date(Date.now() - 86400000).toISOString(),
      job_min_salary: null,
      job_max_salary: null,
      job_is_remote: false,
    },
    {
       job_id: `mock-3-${Date.now()}`,
       job_title: `Junior ${mainTopic}`,
       employer_name: 'Digital Agency',
       job_city: 'Austin',
       job_state: 'TX',
       job_country: 'US',
       job_employment_type: 'PARTTIME',
       job_description: `Looking for a junior ${mainTopic} to help build internal tooling. Knowledge of HTML, CSS, JavaScript is a must.`,
       job_apply_link: 'https://example.com/apply/3',
       job_posted_at_datetime_utc: new Date(Date.now() - 172800000).toISOString(),
       job_min_salary: 60000,
       job_max_salary: 80000,
       job_is_remote: true,
    }
  ];
}
