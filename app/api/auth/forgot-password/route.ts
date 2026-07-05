import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/lib/models/User';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email address is required' }, { status: 400 });
    }

    await dbConnect();
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return NextResponse.json({ error: 'No user registered with this email address' }, { status: 404 });
    }

    
    const mockToken = `reset_token_${Math.floor(100000 + Math.random() * 900000)}`;

    
    return NextResponse.json({
      success: true,
      message: 'Recovery link generated successfully.',
      resetUrl: `/reset-password?email=${encodeURIComponent(user.email)}&token=${mockToken}`,
    });
  } catch (error: any) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
