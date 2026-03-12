export interface ParsedResume {
  skills: string[];
  experience: string[];
  projects: string[];
  education: string[];
  rawText: string;
}

const SKILL_KEYWORDS = [
  'javascript', 'typescript', 'react', 'node', 'python', 'java', 'sql', 'aws', 'docker',
  'kubernetes', 'git', 'html', 'css', 'redux', 'next', 'express', 'mongodb', 'postgresql',
  'graphql', 'rest', 'api', 'machine learning', 'data science', 'agile', 'scrum',
  'figma', 'ci/cd', 'linux', 'testing', 'jest', 'cypress', 'tailwind', 'vue', 'angular',
  'c++', 'c#', 'go', 'rust', 'php', 'ruby', 'swift', 'kotlin', 'flutter', 'react native',
  'tensorflow', 'pytorch', 'nlp', 'computer vision', 'excel', 'power bi', 'tableau',
  'communication', 'leadership', 'problem solving', 'teamwork', 'project management',
];

const SECTION_PATTERNS = {
  skills: /(?:skills?|technical skills?|technologies?|expertise)\s*[:|\-]?\s*([\s\S]*?)(?=\n\n|\n(?:experience|education|projects|work|employment)|$)/i,
  experience: /(?:experience|work experience|employment|professional experience)\s*[:|\-]?\s*([\s\S]*?)(?=\n\n|\n(?:education|projects|skills|summary)|$)/i,
  projects: /(?:projects?|key projects?|selected projects?)\s*[:|\-]?\s*([\s\S]*?)(?=\n\n|\n(?:experience|education|skills)|$)/i,
  education: /(?:education|academic|qualifications?)\s*[:|\-]?\s*([\s\S]*?)(?=\n\n|\n(?:experience|projects|skills)|$)/i,
};

function extractSection(text: string, key: keyof typeof SECTION_PATTERNS): string[] {
  const match = text.match(SECTION_PATTERNS[key]);
  if (!match) return [];
  const content = match[1]
    .split(/\n/)
    .map((l) => l.replace(/^[\s\-•*]+/, '').trim())
    .filter((l) => l.length > 10);
  return content.slice(0, 15);
}

function extractSkillsFromText(text: string): string[] {
  const lower = text.toLowerCase();
  const found = new Set<string>();
  for (const skill of SKILL_KEYWORDS) {
    if (lower.includes(skill)) found.add(skill);
  }
  const section = extractSection(text, 'skills');
  for (const line of section) {
    const parts = line.split(/[,;|/]+/).map((p) => p.trim().toLowerCase());
    for (const p of parts) {
      if (p.length > 2 && p.length < 40) found.add(p);
    }
  }
  return Array.from(found);
}

export function parseResumeText(rawText: string): ParsedResume {
  const text = rawText.replace(/\r\n/g, '\n');
  return {
    skills: extractSkillsFromText(text),
    experience: extractSection(text, 'experience'),
    projects: extractSection(text, 'projects'),
    education: extractSection(text, 'education'),
    rawText: text,
  };
}

export function extractJDKeywords(jd: string): { skills: string[]; topics: string[] } {
  const lower = jd.toLowerCase();
  const skills: string[] = [];
  for (const skill of SKILL_KEYWORDS) {
    if (lower.includes(skill)) skills.push(skill);
  }
  const topics: string[] = [];
  const topicPatterns = [
    /(?:build|develop|implement|create)\s+(?:a\s+)?([^.,\n]+)/gi,
    /(?:experience with|knowledge of|proficient in)\s+([^.,\n]+)/gi,
  ];
  for (const re of topicPatterns) {
    let m;
    while ((m = re.exec(lower)) !== null && topics.length < 10) {
      const t = m[1].trim();
      if (t.length > 5) topics.push(t);
    }
  }
  return { skills, topics };
}

// --- OpenRouter Helper ---
async function fetchOpenRouterUpgrades(projects: string[], jdTopics: string[], missing: string[]): Promise<{ original: string; upgraded: string }[]> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || projects.length === 0) return [];
  
  try {
    const prompt = `You are a resume ATS optimization expert. I will give you a list of original project descriptions from a candidate's resume, the missing skills from the job description (${missing.join(', ')}), and the core JD topics (${jdTopics.slice(0, 3).join(', ')}).
    
For each project, rewrite or suggest a 1-sentence upgrade that makes it sound much more impressive for THIS specific job. Quantify impact where possible or organically weave in the missing skills if it makes sense.

Projects:
${projects.map(p => '- ' + p).join('\n')}

Format your exact response strictly as a JSON array of objects with keys "original" (exact original text) and "upgraded" (the new rewritten sentence). Do not include markdown codeblocks or any other text.`;

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'StyJobs'
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    
    if (!res.ok) return [];
    
    const data = await res.json();
    const content = data.choices[0]?.message?.content;
    
    try {
      // Strip markdown codeblocks if model hallucinated them despite instructions
      const cleaned = content.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch {
      return [];
    }
  } catch (e) {
    console.error('OpenRouter Fail:', e);
    return [];
  }
}

async function fetchOpenRouterIdeas(jdTopics: string[], missing: string[]): Promise<string[]> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return [];
  
  try {
    const prompt = `You are a career coach. A candidate has no portfolio projects on their resume. The job description focuses on these topics: ${jdTopics.slice(0, 3).join(', ')}. The candidate is missing these skills: ${missing.join(', ')}.

Suggest exactly 3 actionable, specific, and impressive portfolio project ideas they can build from scratch to prove they possess the missing skills and understand the core JD topics. Each idea must be exactly one sentence and focus on business value.

Format your exact response strictly as a JSON array of strings. Do not include markdown codeblocks or any other text.`;

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'StyJobs'
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    
    if (!res.ok) return [];
    
    const data = await res.json();
    const content = data.choices[0]?.message?.content;
    
    try {
      const cleaned = content.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleaned);
    } catch {
      return [];
    }
  } catch (e) {
    console.error('OpenRouter Ideas Fail:', e);
    return [];
  }
}

export async function rankResume(
  parsed: ParsedResume,
  jdKeywords: { skills: string[]; topics: string[] },
  githubMetrics?: any
): Promise<{
  score: number;
  breakdown: { category: string; score: number; max: number }[];
  missingSkills: string[];
  recommendedProjects: string[];
  projectUpgrades: { original: string; upgraded: string }[];
  chartData: { name: string; value: number }[];
}> {
  const jdSkills = jdKeywords.skills.length ? jdKeywords.skills : SKILL_KEYWORDS.slice(0, 15);
  const resumeSkillsLower = new Set(parsed.skills.map((s) => s.toLowerCase()));
  const matchedSkills = jdSkills.filter((s) => resumeSkillsLower.has(s.toLowerCase()));
  const missingSkills = jdSkills.filter((s) => !resumeSkillsLower.has(s.toLowerCase())).slice(0, 10);

  // StyJobs Score = (0.25 × SVS) + (0.15 × PC) + (0.20 × Experience Relevance) + (0.20 × Role Fit Score) + (0.10 × Compliance Score) + (0.05 × Momentum) + (0.05 × Bonus)
  
  // 1. SVS (Skill Validation Score) - max 25
  const svs = jdSkills.length
    ? Math.round((matchedSkills.length / jdSkills.length) * 25)
    : Math.min(25, parsed.skills.length * 2);

  // 2. PC (Project Complexity) - max 15
  const pc = parsed.projects.length > 0 ? Math.min(15, parsed.projects.length * 5) : 0;

  // 3. Experience Relevance - max 20
  const experienceRelevance = parsed.experience.length > 0 ? 20 : 5;

  // 4. Role Fit Score - max 20
  const roleFitScore = jdKeywords.topics.length 
    ? Math.min(20, matchedSkills.length * 2 + (parsed.experience.length > 0 ? 5 : 0))
    : 15;

  // 5. Compliance Score - max 10
  // Higher score if parsing naturally found skills, experience, and education
  let complianceScore = 0;
  if (parsed.skills.length > 0) complianceScore += 3;
  if (parsed.experience.length > 0) complianceScore += 4;
  if (parsed.education.length > 0) complianceScore += 3;

  // 6. Momentum & Bonus - max 10
  // Bonus point if they have both projects and experience showing growth, OR active Github commits
  let momentumBonus = (parsed.projects.length > 0 && parsed.experience.length > 0) ? 5 : 0;
  if (githubMetrics && githubMetrics.recentCommits > 10) {
     momentumBonus = 10; // Maxed out from Github Integration!
  } else {
     if (parsed.education.length > 0 && svs > 10) {
       momentumBonus = Math.min(10, momentumBonus + 3); 
     }
     if (githubMetrics && githubMetrics.totalStars > 0) {
       momentumBonus = Math.min(10, momentumBonus + 2); 
     }
  }

  const total = Math.min(100, svs + pc + experienceRelevance + roleFitScore + complianceScore + momentumBonus);

  const breakdown = [
    { category: 'SVS', score: svs, max: 25 },
    { category: 'PC', score: pc, max: 15 },
    { category: 'Experience Relevance', score: experienceRelevance, max: 20 },
    { category: 'Role Fit Score', score: roleFitScore, max: 20 },
    { category: 'Compliance Score', score: complianceScore, max: 10 },
    { category: 'Momentum & Bonus', score: momentumBonus, max: 10 },
  ];

  const chartData = [
    { name: 'SVS', value: svs },
    { name: 'PC', value: pc },
    { name: 'Experience', value: experienceRelevance },
    { name: 'Role Fit', value: roleFitScore },
    { name: 'Compliance', value: complianceScore },
    { name: 'Momentum/Bonus', value: momentumBonus },
  ];

  let recommendedProjects: string[] = [];
  
  if (parsed.projects.length === 0) {
    if (process.env.OPENROUTER_API_KEY) {
       recommendedProjects = await fetchOpenRouterIdeas(jdKeywords.topics, missingSkills);
    }
    
    // Fallback if API fails or isn't set
    if (recommendedProjects.length === 0) {
      if (jdKeywords.topics.length) {
        jdKeywords.topics.slice(0, 3).forEach((t) => {
          recommendedProjects.push(`Build a project involving: ${t}`);
        });
      } else {
        recommendedProjects.push(
          'Add a full-stack project (e.g. CRUD app with auth and API)',
          'Add a project that uses the main tech stack from the job description',
          'Add a project with deployment (e.g. Vercel, AWS, Docker)'
        );
      }
    }
  }

  let projectUpgrades: { original: string; upgraded: string }[] = [];
  if (process.env.OPENROUTER_API_KEY && parsed.projects.length > 0) {
     projectUpgrades = await fetchOpenRouterUpgrades(parsed.projects.slice(0, 3), jdKeywords.topics, missingSkills);
  }
  
  // Fallback to static if API fails or isn't set
  if (projectUpgrades.length === 0) {
    parsed.projects.forEach((proj) => {
      let missingSkillToAdd = missingSkills.length > 0 ? missingSkills[Math.floor(Math.random() * missingSkills.length)] : null;
      let upgraded = '';
      if (missingSkillToAdd) {
        upgraded = `Integrate ${missingSkillToAdd} to increase ATS relevance for this role.`;
      } else {
        upgraded = `Quantify your results (e.g. improved performance by X%, or served Y users).`;
      }
      projectUpgrades.push({ original: proj, upgraded });
    });
  }

  return {
    score: total,
    breakdown,
    missingSkills,
    recommendedProjects: recommendedProjects.slice(0, 5),
    projectUpgrades,
    chartData,
  };
}
