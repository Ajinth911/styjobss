export interface ExternalValidationResult {
  score: number;
  scoreBreakdown?: { category: string; score: number; max: number }[];
  missingSkills?: string[];
  recommendedProjects?: string[];
  chartData?: { name: string; value: number }[];
  improvementTips?: string[];
}

export async function validateWithExternalApi(input: {
  resumeText: string;
  jobDescription?: string;
}): Promise<ExternalValidationResult | null> {
  const url = process.env.VALIDATION_API_URL;
  if (!url) return null;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.VALIDATION_API_KEY
          ? { Authorization: `Bearer ${process.env.VALIDATION_API_KEY}` }
          : {}),
      },
      body: JSON.stringify({
        resumeText: input.resumeText,
        jobDescription: input.jobDescription || '',
      }),
    });

    if (!res.ok) {
      return null;
    }

    const data = (await res.json()) as ExternalValidationResult;
    if (typeof data.score !== 'number') {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

