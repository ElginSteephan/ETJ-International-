import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { logActivity } from '@/lib/activity';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

// GET User's RFQs
export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const res = await query('SELECT * FROM rfqs WHERE user_id = $1 ORDER BY created_at DESC', [decoded.id]);
    return NextResponse.json({ rfqs: res.rows });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// POST New RFQ
export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;

    const data = await req.json();
    
    const result = await query(
      `INSERT INTO rfqs (user_id, product_name, hs_code, quantity, target_price, status) 
       VALUES ($1, $2, $3, $4, $5, 'SUBMITTED') RETURNING *`,
      [decoded.id, data.productName, data.hsCode, data.quantity, data.price]
    );

    const newRfq = result.rows[0];
    await logActivity(decoded.id, 'Created new RFQ', 'RFQ', newRfq.id);

    return NextResponse.json({ success: true, rfq: newRfq });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
