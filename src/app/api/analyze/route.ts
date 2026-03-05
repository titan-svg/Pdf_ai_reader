import { NextResponse } from 'next/server';
import { getDocument, updateDocument, setAnalysis } from '@/lib/mockData';
import { AnalysisResult, ExtractedEntity } from '@/lib/types';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate mock analysis based on document name
function generateMockAnalysis(documentId: string, documentName: string): AnalysisResult {
  const topics = [
    'Contrato', 'Servicios', 'Legal', 'Finanzas', 'Recursos Humanos',
    'Consultoría', 'Comercial', 'Técnico', 'Administrativo'
  ];

  const entities: ExtractedEntity[] = [
    { type: 'organization', value: 'Empresa ABC S.A.', confidence: 0.95 + Math.random() * 0.05, page: 1 },
    { type: 'person', value: 'Carlos Rodríguez', confidence: 0.92 + Math.random() * 0.05, page: 1 },
    { type: 'date', value: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }), confidence: 0.98, page: 1 },
    { type: 'amount', value: `$${(Math.random() * 100000).toFixed(2)} USD`, confidence: 0.94, page: 2 },
    { type: 'location', value: 'Ciudad de México, México', confidence: 0.96, page: 1 },
    { type: 'email', value: 'contacto@empresa.com', confidence: 0.99, page: 3 },
    { type: 'phone', value: '+52 55 1234 5678', confidence: 0.97, page: 3 },
  ];

  const selectedTopics = topics
    .sort(() => Math.random() - 0.5)
    .slice(0, 3 + Math.floor(Math.random() * 3));

  return {
    documentId,
    summary: `Este documento "${documentName.replace('.pdf', '')}" contiene información relevante sobre procesos empresariales. El análisis de IA ha identificado múltiples entidades clave incluyendo organizaciones, personas, fechas y montos. El documento presenta una estructura formal con cláusulas y términos claramente definidos.`,
    entities,
    keyData: {
      'Tipo de Documento': documentName.includes('Contrato') ? 'Contrato' : documentName.includes('Factura') ? 'Factura' : 'Documento General',
      'Fecha de Creación': new Date().toLocaleDateString('es-ES'),
      'Clasificación': 'Confidencial',
      'Departamento': 'Legal / Administración',
      'Estado': 'Activo',
    },
    sentiment: Math.random() > 0.7 ? 'positive' : 'neutral',
    language: 'Español',
    wordCount: Math.floor(Math.random() * 10000) + 500,
    topics: selectedTopics,
    analyzedAt: new Date().toISOString(),
  };
}

export async function POST(request: Request) {
  const body = await request.json();
  const { documentId } = body;

  const document = getDocument(documentId);

  if (!document) {
    return NextResponse.json(
      { error: 'Document not found' },
      { status: 404 }
    );
  }

  // Update document status to processing
  updateDocument(documentId, { status: 'processing' });

  // Simulate AI processing time
  await delay(2000);

  // Generate mock analysis
  const analysis = generateMockAnalysis(documentId, document.name);

  // Save analysis
  setAnalysis(documentId, analysis);

  // Update document status to completed
  updateDocument(documentId, { status: 'completed' });

  return NextResponse.json({
    success: true,
    analysis,
  });
}
