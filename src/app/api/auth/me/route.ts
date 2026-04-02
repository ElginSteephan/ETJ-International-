import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('auth_token')?.value;

    if (!token) {
      return NextResponse.json({ user: null }, { status: 401 });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    return NextResponse.json({ 
      user: {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role
      } 
    });
  } catch (error) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
}
