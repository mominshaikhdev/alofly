import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/lib/models/User';
import Transaction from '@/lib/models/Transaction';
import { getSessionUser } from '@/lib/session';

export async function POST(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { amount, paymentMethod } = await req.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid top-up amount' }, { status: 400 });
    }

    await dbConnect();

    
    const user = await User.findById(session.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    
    user.walletBalance = parseFloat((user.walletBalance + amount).toFixed(2));
    await user.save();

    
    const transaction = await Transaction.create({
      userId: session.userId,
      amount: amount,
      type: 'credit',
      status: 'completed',
    });

    return NextResponse.json({
      userId: user._id,
      name: user.name,
      email: user.email,
      walletBalance: user.walletBalance,
      transaction,
    });
  } catch (error: any) {
    console.error('Wallet top-up error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
