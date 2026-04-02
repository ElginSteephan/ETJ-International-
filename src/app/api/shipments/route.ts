import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Auth filtering based on role as requested
    let res;
    if (decoded.role?.toUpperCase() === 'ADMIN' || decoded.role?.toUpperCase() === 'OPS_MANAGER') {
       res = await query(`
         SELECT s.*, r.product_name 
         FROM shipments s 
         JOIN rfqs r ON s.rfq_id = r.id 
         ORDER BY s.created_at DESC
       `);
    } else {
       res = await query(`
         SELECT s.*, r.product_name 
         FROM shipments s 
         JOIN rfqs r ON s.rfq_id = r.id 
         WHERE r.user_id = $1 
         ORDER BY s.created_at DESC
      `, [decoded.id]);
    }
    
    return NextResponse.json({ shipments: res.rows });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
