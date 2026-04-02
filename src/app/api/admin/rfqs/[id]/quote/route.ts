import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { logActivity, createNotification } from '@/lib/activity';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rfqId } = await context.params;
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    if (decoded.role?.toUpperCase() !== 'ADMIN') {
       return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    
    const { status, targetPrice } = await req.json(); // Usually transitioning to QUOTED or ACCEPTED
    
    // Validate state machine transition
    const validStatuses = ['REVIEWING', 'QUOTED', 'ACCEPTED', 'REJECTED'];
    if (!validStatuses.includes(status)) {
       return NextResponse.json({ error: 'Invalid state transition' }, { status: 400 });
    }

    const res = await query(
      `UPDATE rfqs SET status = $1, target_price = COALESCE($2, target_price) WHERE id = $3 RETURNING *`, 
      [status, targetPrice || null, rfqId]
    );

    const rfq = res.rows[0];

    await logActivity(decoded.id, `Updated RFQ to ${status}`, 'RFQ', rfqId);
    await createNotification(rfq.user_id, `Your RFQ ${rfq.product_name} status updated to ${status}.`, 'RFQ_UPDATE');

    if (status === 'ACCEPTED') {
       // Convert to shipment
       const shipRes = await query(`
         INSERT INTO shipments (rfq_id, mode, status, tracking_number)
         VALUES ($1, 'SEA', 'RFQ_APPROVED', $2) RETURNING id
       `, [rfqId, `ETJ-${Date.now().toString().slice(-6)}`]);
       
       await logActivity(decoded.id, `Spawned Shipment from RFQ`, 'SHIPMENT', shipRes.rows[0].id);
    }
    
    return NextResponse.json({ success: true, rfq });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
