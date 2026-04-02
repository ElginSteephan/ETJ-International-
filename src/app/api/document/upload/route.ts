import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Handling multipart form-data for mock upload
    return NextResponse.json({ message: 'Document uploaded successfully', file_url: '/mock/url.pdf' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to upload document' }, { status: 500 });
  }
}
