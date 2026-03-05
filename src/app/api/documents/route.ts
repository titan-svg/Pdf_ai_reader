import { NextResponse } from 'next/server';
import { getDocuments, addDocument, getStats } from '@/lib/mockData';
import { Document } from '@/lib/types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function GET() {
  await delay(300);

  const documents = getDocuments();
  const stats = getStats();

  return NextResponse.json({
    documents,
    stats,
  });
}

export async function POST(request: Request) {
  await delay(500);

  const body = await request.json();

  const newDocument: Document = {
    id: Math.random().toString(36).substr(2, 9),
    name: body.name,
    size: body.size || Math.floor(Math.random() * 5000000) + 100000,
    uploadedAt: new Date().toISOString(),
    status: 'pending',
    pages: body.pages || Math.floor(Math.random() * 30) + 1,
  };

  const document = addDocument(newDocument);

  return NextResponse.json(document, { status: 201 });
}
