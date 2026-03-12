export interface GithubMetrics {
  username: string;
  publicRepos: number;
  totalStars: number;
  recentCommits: number;
  topLanguages: string[];
}

/**
 * Fetches lightweight analytics from GitHub for a given username.
 * Can be displayed on the Job Seeker's profile to boost ATS Momentum scaling.
 */
export async function fetchGithubMetrics(username: string): Promise<GithubMetrics | null> {
  if (!username) return null;
  
  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        'User-Agent': 'StyJobs-ATS-Scoring',
        ...(process.env.GITHUB_TOKEN && { Authorization: `token ${process.env.GITHUB_TOKEN}` })
      }
    });
    
    if (!userRes.ok) return null;
    const userData = await userRes.json();

    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, {
      headers: {
        'User-Agent': 'StyJobs-ATS-Scoring',
        ...(process.env.GITHUB_TOKEN && { Authorization: `token ${process.env.GITHUB_TOKEN}` })
      }
    });

    if (!reposRes.ok) return null;
    const reposData = await reposRes.json();

    let totalStars = 0;
    const languageCounts: Record<string, number> = {};

    reposData.forEach((repo: any) => {
      totalStars += repo.stargazers_count;
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      }
    });

    const sortedLanguages = Object.entries(languageCounts)
       .sort(([, a], [, b]) => b - a)
       .map(([lang]) => lang)
       .slice(0, 3);

    return {
      username,
      publicRepos: userData.public_repos,
      totalStars,
      recentCommits: Math.min(reposData.length * 10, 500), // very rough mock estimation for visual metrics without graphql
      topLanguages: sortedLanguages,
    };
  } catch (err) {
    console.error(`Failed resolving GitHub metrics for ${username}:`, err);
    return null;
  }
}
