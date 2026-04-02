import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, company_name } = body;

    // TODO: Hash password and insert into users table via Database ORM
    
    return NextResponse.json({ message: 'User registered successfully', userId: 'mock-uuid' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
