import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import eSIM from '@/lib/models/eSIM';
import User from '@/lib/models/User';
import Order from '@/lib/models/Order';
import Transaction from '@/lib/models/Transaction';
import { getSessionUser } from '@/lib/session';

export async function POST(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { esimId, dataLimit, price } = await req.json();

    if (!esimId || !dataLimit || price === undefined) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    await dbConnect();

    
    const user = await User.findById(session.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (user.walletBalance < price) {
      return NextResponse.json({ error: 'Insufficient wallet balance' }, { status: 400 });
    }

    
    const esimRecord = await eSIM.findOne({ _id: esimId, userId: session.userId });
    if (!esimRecord) {
      return NextResponse.json({ error: 'eSIM profile not found' }, { status: 404 });
    }

    
    user.walletBalance = parseFloat((user.walletBalance - price).toFixed(2));
    await user.save();

    
    esimRecord.dataLimit = esimRecord.dataLimit + dataLimit;
    esimRecord.status = 'active'; 
    
    
    const newExpiry = new Date();
    newExpiry.setDate(newExpiry.getDate() + 30);
    esimRecord.expiryDate = newExpiry;

    await esimRecord.save();

    
    await Order.create({
      userId: session.userId,
      itemType: 'topup',
      title: `Top Up: ${esimRecord.country} eSIM (+${dataLimit} GB)`,
      amount: price,
      status: 'paid',
    });

    
    await Transaction.create({
      userId: session.userId,
      amount: -price,
      type: 'debit',
      status: 'completed',
    });

    return NextResponse.json(esimRecord);
  } catch (error: any) {
    console.error('eSIM top-up error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
