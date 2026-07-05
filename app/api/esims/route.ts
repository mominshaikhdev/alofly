import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import eSIM from '@/lib/models/eSIM';
import User from '@/lib/models/User';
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
    const esims = await eSIM.find({ userId: session.userId }).sort({ createdAt: -1 });
    return NextResponse.json(esims);
  } catch (error: any) {
    console.error('Fetch eSIMs error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}


export async function POST(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { country, flag, dataLimit, price } = await req.json();

    if (!country || !flag || !dataLimit || price === undefined) {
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

    
    user.walletBalance = parseFloat((user.walletBalance - price).toFixed(2));
    await user.save();

    
    const randomDigits = Math.floor(100000000 + Math.random() * 900000000).toString();
    const iccid = `8942108165${randomDigits}`;

    
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);

    
    const esim = await eSIM.create({
      userId: session.userId,
      country,
      flag,
      iccid,
      status: 'active',
      dataLimit,
      dataUsed: 0.0,
      expiryDate,
      qrCode: `LPA:1$RSP.ALOFLY.IO$${country.toUpperCase()}-${randomDigits}`,
    });

    
    await Order.create({
      userId: session.userId,
      itemType: 'esim',
      title: `${country} eSIM (${dataLimit} GB)`,
      amount: price,
      status: 'paid',
    });

    
    await Transaction.create({
      userId: session.userId,
      amount: -price,
      type: 'debit',
      status: 'completed',
    });

    return NextResponse.json(esim);
  } catch (error: any) {
    console.error('Purchase eSIM error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
