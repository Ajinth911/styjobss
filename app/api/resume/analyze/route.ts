import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { parseResumeText, extractJDKeywords, rankResume } from '@/lib/resume';
import { getUserById } from '@/lib/db';
import { fetchGithubMetrics } from '@/lib/github';
import type { ResumeAnalysis } from '@/lib/db';
import { validateWithExternalApi } from '@/lib/validationApi';

async function extractTextFromPdf(buffer: Buffer): Promise<string> {
  try {
    const pdfParse = (await import('pdf-parse')).default;
    const data = await pdfParse(buffer);
    return (data && data.text) ? String(data.text) : '';
  } catch (e) {
    console.error('PDF parse error:', e);
    return '';
  }
}

async function extractTextFromImage(buffer: Buffer): Promise<string> {
  try {
    const Tesseract = (await import('tesseract.js')).default;
    const { data: { text } } = await Tesseract.recognize(buffer, 'eng');
    return text || '';
  } catch (e) {
    console.error('Image parse error:', e);
    return '';
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let githubMetrics = null;
  try {
     const user = await getUserById(session.userId);
     if (user && (user as any).githubProfile) {
        githubMetrics = await fetchGithubMetrics((user as any).githubProfile);
     }
  } catch (err) {
    console.error('Silent fail resolving GitHub on analysis', err);
  }

  try {
    const contentType = req.headers.get('content-type') || '';
    let rawText = '';
    let jobDescription = '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('file') as File | null;
      const jd = formData.get('jobDescription') as string | null;
      if (jd) jobDescription = String(jd);

      if (file) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const isPdf = file.type === 'application/pdf' || file.name?.toLowerCase().endsWith('.pdf');
        const isImage = file.type.startsWith('image/') || /\.(png|jpe?g|webp)$/i.test(file.name || '');
        if (isPdf) {
           rawText = await extractTextFromPdf(buffer);
        } else if (isImage) {
           rawText = await extractTextFromImage(buffer);
        } else {
           rawText = new TextDecoder().decode(bytes);
        }
      }
    } else {
      const body = await req.json();
      rawText = body.text || body.rawText || '';
      jobDescription = body.jobDescription || '';
    }

    if (!rawText || rawText.trim().length < 20) {
      return NextResponse.json(
        { error: 'Please provide resume text or upload a valid PDF/Image with readable text.' },
        { status: 400 }
      );
    }

    const parsed = parseResumeText(rawText);
    const jdKeywords = extractJDKeywords(jobDescription);

    const external = await validateWithExternalApi({
      resumeText: parsed.rawText,
      jobDescription,
    });

    const localRank = await rankResume(parsed, jdKeywords, githubMetrics);

    const ranked = external
      ? {
          score: external.score,
          breakdown:
            external.scoreBreakdown && external.scoreBreakdown.length
              ? external.scoreBreakdown
              : localRank.breakdown,
          missingSkills:
            external.missingSkills && external.missingSkills.length
              ? external.missingSkills
              : localRank.missingSkills,
          recommendedProjects:
            external.recommendedProjects && external.recommendedProjects.length
              ? external.recommendedProjects
              : localRank.recommendedProjects,
          projectUpgrades: localRank.projectUpgrades,
          chartData:
            external.chartData && external.chartData.length
              ? external.chartData
              : localRank.chartData,
          improvementTips: external.improvementTips || [],
          source: 'external' as const,
        }
      : {
          ...localRank,
          improvementTips: [] as string[],
          source: 'local' as const,
        };

    const analysis: ResumeAnalysis = {
      rawText: rawText.slice(0, 5000),
      skills: parsed.skills,
      experience: parsed.experience,
      projects: parsed.projects,
      education: parsed.education,
      score: ranked.score,
      scoreBreakdown: ranked.breakdown,
      missingSkills: ranked.missingSkills,
      recommendedProjects: ranked.recommendedProjects,
      projectUpgrades: (ranked as any).projectUpgrades || [],
      chartData: ranked.chartData,
    };

    return NextResponse.json({
      analysis,
      jobDescription: jobDescription || undefined,
      source: ranked.source,
      improvementTips: ranked.improvementTips,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
