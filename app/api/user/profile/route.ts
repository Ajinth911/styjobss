import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import connectToDatabase from '@/lib/mongodb';
import { User } from '@/lib/db';

export async function PUT(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { githubProfile } = await req.json();

    if (githubProfile === undefined) {
      return NextResponse.json({ error: 'Missing githubProfile parameter' }, { status: 400 });
    }

    await connectToDatabase();
    
    // Using string interpolation for regex extraction if user inputs a full URL
    let username = githubProfile.trim();
    if (username.includes('github.com/')) {
       username = username.split('github.com/')[1].replace('/', '');
    }

    const updated = await User.findByIdAndUpdate(
      session.userId,
      { githubProfile: username },
      { new: true }
    ).lean();

    if (!updated) {
       return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, githubProfile: updated.githubProfile });
  } catch (error) {
    console.error('Failed to update profile:', error);
    return NextResponse.json({ error: 'Failed to update user profile' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const user = await User.findById(session.userId).lean();
    
    if (!user) {
       return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ githubProfile: user.githubProfile || '' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve user profile' }, { status: 500 });
  }
}
