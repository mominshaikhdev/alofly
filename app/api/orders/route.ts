import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Order from '@/lib/models/Order';
import Transaction from '@/lib/models/Transaction';
import { getSessionUser } from '@/lib/session';

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    
    const orders = await Order.find({ userId: session.userId }).sort({ createdAt: -1 }).limit(10);
    const transactions = await Transaction.find({ userId: session.userId }).sort({ createdAt: -1 }).limit(10);

    return NextResponse.json({
      orders,
      transactions,
    });
  } catch (error: any) {
    console.error('Fetch billing history error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
