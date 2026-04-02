import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { logActivity, createNotification } from '@/lib/activity';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: shipmentId } = await context.params;
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    if (decoded.role?.toUpperCase() !== 'ADMIN' && decoded.role?.toUpperCase() !== 'OPS_MANAGER') {
       return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    
    const { status, notes, location } = await req.json(); 
    
    // Validate target stage
    const validStages = [
       'RFQ_APPROVED', 'SUPPLIER_FINALIZED', 'PRODUCTION', 
       'QUALITY_CHECK', 'SHIPPING', 'CUSTOMS_CLEARANCE', 'DELIVERED', 'CANCELLED'
    ];
    if (!validStages.includes(status)) {
       return NextResponse.json({ error: 'Invalid EXIM shipment stage' }, { status: 400 });
    }

    // Update main shipment status
    await query(`UPDATE shipments SET status = $1 WHERE id = $2`, [status, shipmentId]);

    // Insert into shipment_activities for timeline
    await query(
       `INSERT INTO shipment_activities (shipment_id, status, description, location, activity_date) VALUES ($1, $2, $3, $4, NOW())`,
       [shipmentId, status, notes || '', location || '']
    );

    // Fetch user to notify
    const fetchUser = await query(`SELECT r.user_id FROM shipments s JOIN rfqs r ON s.rfq_id = r.id WHERE s.id = $1`, [shipmentId]);
    const userId = fetchUser.rows[0]?.user_id;

    if (userId) {
       await createNotification(userId, `Shipment Tracking Update: Advanced to ${status.replace('_', ' ')}. Notes: ${notes}`, 'SHIPMENT_UPDATE');
    }

    await logActivity(decoded.id, `Updated Shipment Stage to ${status}`, 'SHIPMENT', shipmentId);
    
    return NextResponse.json({ success: true, message: `Advanced shipment to ${status}` });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
