import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: rfqId } = await context.params;
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;

    // Validate ownership
    if (decoded.role?.toUpperCase() === 'CUSTOMER') {
        const ownerCheck = await query(`SELECT user_id FROM rfqs WHERE id = $1`, [rfqId]);
        if (ownerCheck.rows[0]?.user_id !== decoded.id) {
             return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
        }
    }

    const rfqRes = await query(`SELECT * FROM rfqs WHERE id = $1`, [rfqId]);
    const rfq = rfqRes.rows[0];
    if (!rfq) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const shipmentRes = await query(`SELECT * FROM shipments WHERE rfq_id = $1`, [rfqId]);
    const shipment = shipmentRes.rows[0] || null;

    let activities = [];
    if (shipment) {
        const actRes = await query(`SELECT * FROM shipment_activities WHERE shipment_id = $1 ORDER BY activity_date ASC`, [shipment.id]);
        activities = actRes.rows;
    }

    const docsRes = await query(`SELECT * FROM documents WHERE entity_id = $1 OR (entity_type = 'SHIPMENT' AND entity_id = $2)`, [rfqId, shipment?.id]);
    const documents = docsRes.rows;

    return NextResponse.json({ rfq, shipment, activities, documents });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
