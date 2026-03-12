# StyJobs

Resume analysis and job matching: scan your resume, get a score, charts, skill and project recommendations, and matching job vacancies when you score 80%+.

## Features

- **Login & Sign up** – Create an account and sign in
- **Resume scan** – Upload a PDF or paste resume text
- **Resume ranking** – Score (0–100%) against an optional job description
- **Charts** – Bar chart (score breakdown) and radar chart (skills, experience, projects, education)
- **Skill recommendations** – Suggests skills to learn when they’re missing from your resume
- **Project recommendations** – Suggests project ideas when you lack projects or they don’t match the JD
- **Job vacancies** – If your score is **80% or above**, shows best matching job openings

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

1. **Sign up** or **log in** from the home page.
2. On the **dashboard**, optionally paste a **job description** to match against.
3. **Upload a PDF** resume or **paste resume text**, then click **Analyze resume**.
4. Review your **score**, **charts**, **skills to learn**, and **recommended projects**.
5. If your score is **≥ 80%**, the **Best matching job vacancies** section appears with suitable roles.

## Tech

- Next.js 14 (App Router), React, TypeScript
- Tailwind CSS, Recharts
- Auth: JWT in httpOnly cookies, bcrypt
- Data: JSON files in `data/` (users, resumes)
- PDF parsing: `pdf-parse`

## Environment

Optional: set `JWT_SECRET` in `.env` for production.
# styjobss
