import { NextResponse } from 'next/server';
import { getDocument, updateDocument, deleteDocument, getAnalysis } from '@/lib/mockData';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await delay(300);

  const { id } = await params;
  const document = getDocument(id);

  if (!document) {
    return NextResponse.json(
      { error: 'Document not found' },
      { status: 404 }
    );
  }

  const analysis = getAnalysis(id);

  return NextResponse.json({
    document,
    analysis,
  });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await delay(300);

  const { id } = await params;
  const body = await request.json();

  const document = updateDocument(id, body);

  if (!document) {
    return NextResponse.json(
      { error: 'Document not found' },
      { status: 404 }
    );
  }

  return NextResponse.json(document);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await delay(300);

  const { id } = await params;
  deleteDocument(id);

  return NextResponse.json({ success: true });
}
