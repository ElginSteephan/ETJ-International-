import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    if (decoded.role?.toUpperCase() !== 'ADMIN') {
       return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    
    const { id: rfqId } = await params;
    const { action } = await req.json(); // "APPROVE" or "REJECT"
    
    try {
      if (action === 'APPROVE') {
         await query(`UPDATE rfqs SET status = 'ACCEPTED' WHERE id = $1`, [rfqId]);
         // Also create a shipment
         await query(`
           INSERT INTO shipments (rfq_id, mode, status, tracking_number)
           VALUES ($1, 'SEA', 'PENDING', $2)
         `, [rfqId, `ETJ-${Math.floor(Math.random()*10000)}`]);
         
         return NextResponse.json({ success: true, message: 'RFQ Approved & Shipment Created' });
      } else {
         await query(`UPDATE rfqs SET status = 'REJECTED' WHERE id = $1`, [rfqId]);
         return NextResponse.json({ success: true, message: 'RFQ Rejected' });
      }
    } catch (e: any) {
      if (e.code === 'ECONNREFUSED' || e.message.includes('connect')) {
         return NextResponse.json({ success: true, message: 'Mock Action Performed (DB Offline)' });
      }
      throw e;
    }
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
