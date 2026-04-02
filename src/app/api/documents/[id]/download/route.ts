import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: docId } = await context.params;
    const token = req.cookies.get('auth_token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    // Fetch document details
    const docRes = await query(`SELECT * FROM documents WHERE id = $1`, [docId]);
    const document = docRes.rows[0];

    if (!document) return NextResponse.json({ error: 'Document not found' }, { status: 404 });

    // Enforce Access Control Document Level
    if (decoded.role?.toUpperCase() === 'CUSTOMER') {
        let isOwner = false;
        if (document.entity_type === 'RFQ') {
           const rfqCheck = await query(`SELECT user_id FROM rfqs WHERE id = $1`, [document.entity_id]);
           if (rfqCheck.rows[0]?.user_id === decoded.id) isOwner = true;
        } else if (document.entity_type === 'SHIPMENT') {
           const shipCheck = await query(`SELECT r.user_id FROM shipments s JOIN rfqs r ON s.rfq_id = r.id WHERE s.id = $1`, [document.entity_id]);
           if (shipCheck.rows[0]?.user_id === decoded.id) isOwner = true;
        }

        if (!isOwner) {
            return NextResponse.json({ error: 'Forbidden. Document does not belong to your account.' }, { status: 403 });
        }
    }

    // Read the physical file
    const absolutePath = path.join(process.cwd(), 'public', document.file_url);
    if (!fs.existsSync(absolutePath)) {
        return NextResponse.json({ error: 'Physical file missing from server storage' }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(absolutePath);
    const fileName = path.basename(absolutePath);
    
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Content-Type': 'application/octet-stream',
      }
    });

  } catch (err) {
    console.error('Download Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
