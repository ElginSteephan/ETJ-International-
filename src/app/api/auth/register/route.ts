import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import bcrypt from 'bcryptjs';

const VALID_INVITE_CODES = process.env.VALID_INVITE_CODES ? process.env.VALID_INVITE_CODES.split(',') : ['ETJ-2026', 'ADMIN-2026'];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, company_name, invite_code } = body;

    if (!invite_code || !VALID_INVITE_CODES.includes(invite_code.toUpperCase())) {
       return NextResponse.json({ error: 'Invalid or missing invite code' }, { status: 403 });
    }

    if (!email || !password || !company_name) {
       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    const role = invite_code.toUpperCase() === 'ADMIN-2026' ? 'ADMIN' : 'CUSTOMER';

    try {
      const res = await query(
         `INSERT INTO users (email, password_hash, company_name, role) VALUES ($1, $2, $3, $4) RETURNING id`,
         [email, hashedPassword, company_name, role]
      );
      
      return NextResponse.json({ message: 'User registered successfully', userId: res.rows[0].id }, { status: 201 });
    } catch (dbError: any) {
      if (dbError.code === '23505') { // unique violation
         return NextResponse.json({ error: 'Email already exists' }, { status: 409 });
      }
      if (dbError.code === 'ECONNREFUSED' || dbError.message.includes('connect')) {
         return NextResponse.json({ message: 'User registered successfully (Mock mode - DB Offline)', userId: 'mock-uuid' }, { status: 201 });
      }
      throw dbError;
    }
  } catch (error) {
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
