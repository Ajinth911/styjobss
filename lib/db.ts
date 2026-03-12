import mongoose from 'mongoose';
import connectToDatabase from '@/lib/mongodb';

// === SCHEMAS ===

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['jobseeker', 'recruiter', 'admin'], default: 'jobseeker' },
  company: { type: String }, // For recruiters
  githubProfile: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.models.User || mongoose.model('User', UserSchema);

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, required: true }, // full-time, part-time, internship
  salaryRange: { type: String },
  isRemote: { type: Boolean, default: false },
  description: { type: String, required: true },
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  externalJobId: { type: String }, // If synced from JSearch
  postedDate: { type: Date, default: Date.now },
});

export const Job = mongoose.models.Job || mongoose.model('Job', JobSchema);

const ApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
  styjobsScore: { type: Number, required: true }, // The newly integrated ATS score
  scoreBreakdown: { type: mongoose.Schema.Types.Mixed },
  status: { type: String, enum: ['applied', 'shortlisted', 'rejected'], default: 'applied' },
  appliedAt: { type: Date, default: Date.now },
});

export const Application = mongoose.models.Application || mongoose.model('Application', ApplicationSchema);

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String },
  rawText: { type: String },
  skills: [String],
  experience: [String],
  projects: [String],
  education: [String],
  createdAt: { type: Date, default: Date.now }
});

export const Resume = mongoose.models.Resume || mongoose.model('Resume', ResumeSchema);

// === INTERFACES & BACKWARD COMPATIBILITY ===

export interface StoredUser {
  id: string; // Map from _id
  email: string;
  name: string;
  passwordHash: string;
  role: 'jobseeker' | 'recruiter' | 'admin';
  createdAt: string;
}

export interface ResumeAnalysis {
  rawText: string;
  skills: string[];
  experience: string[];
  projects: string[];
  education: string[];
  score: number;
  scoreBreakdown: { category: string; score: number; max: number }[];
  missingSkills: string[];
  recommendedProjects: string[];
  projectUpgrades?: { original: string; upgraded: string }[];
  chartData: { name: string; value: number }[];
}

export async function getUsers(): Promise<StoredUser[]> {
  await connectToDatabase();
  const users = await User.find().sort({ createdAt: -1 }).lean();
  return users.map((u: any) => ({
    id: u._id.toString(),
    email: u.email,
    name: u.name,
    passwordHash: u.passwordHash,
    role: u.role,
    createdAt: u.createdAt.toISOString(),
  }));
}

export async function getUserByEmail(email: string): Promise<StoredUser | null> {
  await connectToDatabase();
  const u = await User.findOne({ email: { $regex: new RegExp(`^${email}$`, 'i') } }).lean();
  if (!u) return null;
  return {
    id: u._id.toString(),
    email: u.email,
    name: u.name,
    passwordHash: u.passwordHash,
    role: u.role,
    createdAt: u.createdAt.toISOString(),
  };
}

export async function getUserById(id: string): Promise<StoredUser | null> {
  await connectToDatabase();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const u = await User.findById(id).lean();
  if (!u) return null;
  return {
    id: u._id.toString(),
    email: u.email,
    name: u.name,
    passwordHash: u.passwordHash,
    role: u.role,
    createdAt: u.createdAt.toISOString(),
  };
}

export async function createUser(user: Partial<StoredUser>): Promise<StoredUser> {
  await connectToDatabase();
  const newUser = await User.create({
    email: user.email,
    name: user.name,
    passwordHash: user.passwordHash,
    role: user.role || 'jobseeker',
  });
  return {
    id: newUser._id.toString(),
    email: newUser.email,
    name: newUser.name,
    passwordHash: newUser.passwordHash,
    role: newUser.role,
    createdAt: newUser.createdAt.toISOString(),
  };
}

// Temporary mocks for older APIs to not break during transition
export async function getResumes(): Promise<any[]> {
  await connectToDatabase();
  return Resume.find().lean();
}

export async function saveResumes(resumes: any[]): Promise<void> {
  // Logic deprecated in favor of individual creation
}

export async function getTopJobMatches(limit: number = 10): Promise<any[]> {
  await connectToDatabase();
  return Application.find().sort({ styjobsScore: -1 }).limit(limit).populate('userId jobId').lean();
}

export async function recordJobMatches(
  userId: string,
  matches: Array<{
    jobId: string;
    jobTitle: string;
    company: string;
    location: string;
    type: string;
    matchScore: number;
  }>
): Promise<void> {
  await connectToDatabase();
  // Deprecating the SQLite bulk insert format in favor of Mongoose Applications if we want to trace these later.
  // For now, this is kept backwards-compatible so the `/api/jobs` query finishes successfully.
}
