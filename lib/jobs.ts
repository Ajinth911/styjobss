export interface JobVacancy {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  matchScore: number;
  description: string;
  skills: string[];
  postedAt: string;
}

export const MOCK_JOBS: JobVacancy[] = [
  {
    id: '1',
    title: 'Senior Full Stack Developer',
    company: 'TechCorp Inc.',
    location: 'Remote',
    type: 'Full-time',
    matchScore: 92,
    description: 'Build scalable web applications with React and Node.js. Experience with AWS and databases required.',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL'],
    postedAt: '2025-03-01',
  },
  {
    id: '2',
    title: 'Frontend Engineer',
    company: 'Design Labs',
    location: 'San Francisco, CA',
    type: 'Full-time',
    matchScore: 88,
    description: 'Create beautiful user interfaces with React, TypeScript, and modern CSS. Figma experience a plus.',
    skills: ['React', 'TypeScript', 'CSS', 'Figma', 'Next.js'],
    postedAt: '2025-03-02',
  },
  {
    id: '3',
    title: 'Backend Developer',
    company: 'DataFlow Systems',
    location: 'New York, NY',
    type: 'Full-time',
    matchScore: 85,
    description: 'Design and maintain APIs and microservices. Strong experience with Node.js, Python, or Go.',
    skills: ['Node.js', 'Python', 'REST', 'PostgreSQL', 'Docker'],
    postedAt: '2025-03-03',
  },
  {
    id: '4',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'Contract',
    matchScore: 90,
    description: 'End-to-end feature development. React, Node, SQL, and cloud deployment experience needed.',
    skills: ['React', 'Node.js', 'SQL', 'AWS', 'Git'],
    postedAt: '2025-03-04',
  },
  {
    id: '5',
    title: 'Software Engineer - Web',
    company: 'Global Solutions',
    location: 'Austin, TX',
    type: 'Full-time',
    matchScore: 87,
    description: 'Develop customer-facing web applications. Agile team, modern stack.',
    skills: ['JavaScript', 'React', 'API', 'Agile', 'Testing'],
    postedAt: '2025-03-05',
  },
];

export function getBestMatchingJobs(resumeSkills: string[], minScore: number = 80): JobVacancy[] {
  const lower = (s: string) => s.toLowerCase();
  const resumeSet = new Set(resumeSkills.map(lower));
  return MOCK_JOBS.map((job) => {
    const matched = job.skills.filter((s) => resumeSet.has(lower(s))).length;
    const matchScore = Math.min(98, 70 + matched * 6 + Math.floor(Math.random() * 5));
    return { ...job, matchScore };
  })
    .filter((j) => j.matchScore >= minScore)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
}
