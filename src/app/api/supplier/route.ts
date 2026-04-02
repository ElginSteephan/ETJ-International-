import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  return NextResponse.json({ data: [] }, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({ message: 'Supplier added successfully', id: 'mock-supplier-id' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add supplier' }, { status: 500 });
  }
}
