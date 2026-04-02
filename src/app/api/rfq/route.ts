import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({ message: 'RFQ created successfully', id: 'mock-rfq-id' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create RFQ' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  return NextResponse.json({ data: [] }, { status: 200 });
}
