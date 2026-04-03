import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req: NextRequest, { params }: { params: Promise<{ number: string }> }) {
  try {
    const { number } = await params;
    
    // Fetch shipment via tracking_number.
    // Ensure we don't return sensitive RFQ data here, just status and generic payload info.
    const res = await query(`
      SELECT s.id, s.tracking_number, s.status, s.mode, s.created_at, r.product_name, r.quantity 
      FROM shipments s
      JOIN rfqs r ON s.rfq_id = r.id
      WHERE s.tracking_number = $1
    `, [number]);

    if (res.rows.length === 0) {
      return NextResponse.json({ error: 'Shipment not found' }, { status: 404 });
    }

    const shipment = res.rows[0];

    // Fetch activities for public timeline
    const activitiesRes = await query(`
       SELECT title, description, created_at, status 
       FROM operations_logs
       WHERE entity_type = 'SHIPMENT' AND entity_id = $1
       ORDER BY created_at ASC
    `, [shipment.id]);

    return NextResponse.json({
      shipment: {
        tracking_number: shipment.tracking_number,
        status: shipment.status,
        mode: shipment.mode,
        product_name: shipment.product_name,
        quantity: shipment.quantity,
        created_at: shipment.created_at
      },
      activities: activitiesRes.rows
    });
  } catch (error) {
    console.error("Public Tracking API Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
