import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({ message: 'Shipment created successfully', id: 'mock-shipment-id' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create Shipment' }, { status: 500 });
  }
}
