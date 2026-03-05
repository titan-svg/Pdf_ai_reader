import { NextResponse } from 'next/server';
import { getReports, addReport } from '@/lib/mockData';
import { Report } from '@/lib/types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function GET() {
  await delay(300);

  const reports = getReports();

  return NextResponse.json({ reports });
}

export async function POST(request: Request) {
  await delay(500);

  const body = await request.json();

  const newReport: Report = {
    id: Math.random().toString(36).substr(2, 9),
    name: body.name,
    type: body.type || 'summary',
    documentIds: body.documentIds || [],
    createdAt: new Date().toISOString(),
    status: 'generating',
  };

  const report = addReport(newReport);

  // Simulate report generation completion after some time
  setTimeout(() => {
    report.status = 'ready';
  }, 5000);

  return NextResponse.json(report, { status: 201 });
}
