import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { saveFile } from '@/lib/storage';
import { logActivity, createNotification } from '@/lib/activity';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Only Admin / Ops can upload documents in the managed flow
    if (decoded.role?.toUpperCase() !== 'ADMIN' && decoded.role?.toUpperCase() !== 'OPS_MANAGER') {
       return NextResponse.json({ error: 'Forbidden. Customers cannot directly upload legal documents.' }, { status: 403 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;
    const documentType = formData.get('documentType') as string; // INVOICE, BILL_OF_LADING, PACKING_LIST
    const entityId = formData.get('entityId') as string;
    const entityType = formData.get('entityType') as string; // RFQ / SHIPMENT

    if (!file || !entityId || !entityType) {
        return NextResponse.json({ error: 'Missing document or entity pairing' }, { status: 400 });
    }

    // Abstract storage call
    const savedUrl = await saveFile(file, entityType.toLowerCase() as any);

    // Write to DB
    const insertRes = await query(
      `INSERT INTO documents (entity_id, entity_type, file_url, document_type, uploaded_by) 
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [entityId, entityType, savedUrl, documentType, decoded.id]
    );

    await logActivity(decoded.id, `Uploaded ${documentType} document`, entityType.toUpperCase() as any, entityId);

    // Notify Customer
    if (entityType === 'SHIPMENT') {
       const userRes = await query(`SELECT r.user_id FROM shipments s JOIN rfqs r ON s.rfq_id = r.id WHERE s.id = $1`, [entityId]);
       if (userRes.rows[0]) {
          await createNotification(userRes.rows[0].user_id, `A new document (${documentType}) has been attached to your shipment.`, 'SYSTEM');
       }
    }

    return NextResponse.json({ success: true, documentPath: savedUrl });
  } catch (err) {
    console.error('Upload Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
