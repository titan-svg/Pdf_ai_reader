import { Document, AnalysisResult, Report, DashboardStats } from './types';

export const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Contrato_Servicios_2024.pdf',
    size: 2456789,
    uploadedAt: '2024-01-15T10:30:00Z',
    status: 'completed',
    pages: 12,
  },
  {
    id: '2',
    name: 'Factura_Enero_2024.pdf',
    size: 345678,
    uploadedAt: '2024-01-14T14:22:00Z',
    status: 'completed',
    pages: 3,
  },
  {
    id: '3',
    name: 'Informe_Financiero_Q4.pdf',
    size: 5678901,
    uploadedAt: '2024-01-13T09:15:00Z',
    status: 'completed',
    pages: 45,
  },
  {
    id: '4',
    name: 'Propuesta_Comercial.pdf',
    size: 1234567,
    uploadedAt: '2024-01-12T16:45:00Z',
    status: 'processing',
    pages: 8,
  },
  {
    id: '5',
    name: 'Acta_Reunion_Directiva.pdf',
    size: 567890,
    uploadedAt: '2024-01-11T11:00:00Z',
    status: 'completed',
    pages: 5,
  },
  {
    id: '6',
    name: 'Manual_Procedimientos.pdf',
    size: 8901234,
    uploadedAt: '2024-01-10T08:30:00Z',
    status: 'pending',
    pages: 78,
  },
  {
    id: '7',
    name: 'Contrato_Arrendamiento.pdf',
    size: 987654,
    uploadedAt: '2024-01-09T13:20:00Z',
    status: 'completed',
    pages: 15,
  },
  {
    id: '8',
    name: 'Poliza_Seguro_2024.pdf',
    size: 1567890,
    uploadedAt: '2024-01-08T10:10:00Z',
    status: 'completed',
    pages: 22,
  },
];

export const mockAnalysisResults: Record<string, AnalysisResult> = {
  '1': {
    documentId: '1',
    summary: 'Contrato de servicios profesionales entre Empresa ABC S.A. y Consultores XYZ para el período 2024. Incluye términos de servicio, condiciones de pago, cláusulas de confidencialidad y términos de terminación del contrato.',
    entities: [
      { type: 'organization', value: 'Empresa ABC S.A.', confidence: 0.98, page: 1 },
      { type: 'organization', value: 'Consultores XYZ', confidence: 0.96, page: 1 },
      { type: 'date', value: '15 de Enero de 2024', confidence: 0.99, page: 1 },
      { type: 'date', value: '31 de Diciembre de 2024', confidence: 0.97, page: 2 },
      { type: 'amount', value: '$150,000.00 USD', confidence: 0.95, page: 3 },
      { type: 'person', value: 'Carlos García Mendoza', confidence: 0.94, page: 11 },
      { type: 'person', value: 'María López Fernández', confidence: 0.93, page: 11 },
      { type: 'email', value: 'legal@empresaabc.com', confidence: 0.99, page: 12 },
      { type: 'phone', value: '+52 55 1234 5678', confidence: 0.97, page: 12 },
      { type: 'location', value: 'Ciudad de México, México', confidence: 0.96, page: 1 },
    ],
    keyData: {
      'Tipo de Documento': 'Contrato de Servicios',
      'Fecha de Inicio': '15 de Enero de 2024',
      'Fecha de Vencimiento': '31 de Diciembre de 2024',
      'Monto Total': '$150,000.00 USD',
      'Forma de Pago': 'Mensual',
      'Jurisdicción': 'Ciudad de México',
    },
    sentiment: 'neutral',
    language: 'Español',
    wordCount: 4523,
    topics: ['Contrato', 'Servicios Profesionales', 'Legal', 'Consultoría'],
    analyzedAt: '2024-01-15T10:35:00Z',
  },
  '2': {
    documentId: '2',
    summary: 'Factura por servicios de consultoría correspondiente al mes de enero 2024. Detalla los servicios prestados, horas trabajadas y montos a pagar.',
    entities: [
      { type: 'organization', value: 'Consultores XYZ', confidence: 0.98, page: 1 },
      { type: 'date', value: '31 de Enero de 2024', confidence: 0.99, page: 1 },
      { type: 'amount', value: '$12,500.00 USD', confidence: 0.99, page: 1 },
      { type: 'amount', value: '$2,000.00 USD (IVA)', confidence: 0.97, page: 2 },
      { type: 'email', value: 'facturacion@consultoresxyz.com', confidence: 0.98, page: 3 },
    ],
    keyData: {
      'Número de Factura': 'FAC-2024-0125',
      'Fecha de Emisión': '31 de Enero de 2024',
      'Subtotal': '$12,500.00 USD',
      'IVA (16%)': '$2,000.00 USD',
      'Total': '$14,500.00 USD',
      'Fecha de Vencimiento': '15 de Febrero de 2024',
    },
    sentiment: 'neutral',
    language: 'Español',
    wordCount: 856,
    topics: ['Facturación', 'Consultoría', 'Servicios'],
    analyzedAt: '2024-01-14T14:25:00Z',
  },
  '3': {
    documentId: '3',
    summary: 'Informe financiero del cuarto trimestre de 2023. Presenta análisis de ingresos, gastos, utilidades y proyecciones para el siguiente año fiscal. Incluye gráficos comparativos y análisis de tendencias.',
    entities: [
      { type: 'organization', value: 'Grupo Financiero Global', confidence: 0.97, page: 1 },
      { type: 'date', value: 'Q4 2023', confidence: 0.99, page: 1 },
      { type: 'amount', value: '$45,678,000.00 USD', confidence: 0.96, page: 5 },
      { type: 'amount', value: '$12,345,000.00 USD', confidence: 0.95, page: 8 },
      { type: 'person', value: 'Roberto Sánchez', confidence: 0.92, page: 2 },
      { type: 'location', value: 'América Latina', confidence: 0.94, page: 15 },
    ],
    keyData: {
      'Período': 'Q4 2023',
      'Ingresos Totales': '$45,678,000.00 USD',
      'Gastos Operativos': '$33,333,000.00 USD',
      'Utilidad Neta': '$12,345,000.00 USD',
      'Margen de Utilidad': '27.03%',
      'Crecimiento vs Q3': '+8.5%',
    },
    sentiment: 'positive',
    language: 'Español',
    wordCount: 15678,
    topics: ['Finanzas', 'Reportes', 'Análisis Financiero', 'Trimestral'],
    analyzedAt: '2024-01-13T09:20:00Z',
  },
  '5': {
    documentId: '5',
    summary: 'Acta de la reunión de la junta directiva celebrada el 10 de enero de 2024. Se discutieron temas de estrategia corporativa, aprobación de presupuestos y nombramiento de nuevos ejecutivos.',
    entities: [
      { type: 'organization', value: 'Junta Directiva', confidence: 0.99, page: 1 },
      { type: 'date', value: '10 de Enero de 2024', confidence: 0.99, page: 1 },
      { type: 'person', value: 'Dr. Alejandro Martínez', confidence: 0.96, page: 1 },
      { type: 'person', value: 'Lic. Patricia Ruiz', confidence: 0.95, page: 2 },
      { type: 'person', value: 'Ing. Fernando Castro', confidence: 0.94, page: 3 },
      { type: 'amount', value: '$5,000,000.00 USD', confidence: 0.93, page: 4 },
    ],
    keyData: {
      'Tipo de Reunión': 'Ordinaria',
      'Fecha': '10 de Enero de 2024',
      'Presidente': 'Dr. Alejandro Martínez',
      'Secretario': 'Lic. Patricia Ruiz',
      'Asistentes': '8 de 10 miembros',
      'Acuerdos Aprobados': '5',
    },
    sentiment: 'neutral',
    language: 'Español',
    wordCount: 2345,
    topics: ['Corporativo', 'Junta Directiva', 'Actas', 'Gobierno Corporativo'],
    analyzedAt: '2024-01-11T11:05:00Z',
  },
  '7': {
    documentId: '7',
    summary: 'Contrato de arrendamiento de oficinas corporativas en el edificio Torre Central. Establece términos de renta, mantenimiento, y condiciones de uso del inmueble por un período de 3 años.',
    entities: [
      { type: 'organization', value: 'Inmobiliaria Torre Central S.A.', confidence: 0.97, page: 1 },
      { type: 'location', value: 'Av. Reforma 500, Piso 15', confidence: 0.98, page: 1 },
      { type: 'date', value: '1 de Febrero de 2024', confidence: 0.99, page: 2 },
      { type: 'amount', value: '$25,000.00 USD/mes', confidence: 0.96, page: 3 },
      { type: 'person', value: 'Arq. Luis Hernández', confidence: 0.94, page: 14 },
    ],
    keyData: {
      'Tipo': 'Arrendamiento Comercial',
      'Ubicación': 'Av. Reforma 500, Piso 15',
      'Superficie': '850 m²',
      'Renta Mensual': '$25,000.00 USD',
      'Depósito': '$50,000.00 USD',
      'Vigencia': '3 años',
    },
    sentiment: 'neutral',
    language: 'Español',
    wordCount: 5678,
    topics: ['Arrendamiento', 'Inmobiliario', 'Contrato', 'Oficinas'],
    analyzedAt: '2024-01-09T13:25:00Z',
  },
  '8': {
    documentId: '8',
    summary: 'Póliza de seguro integral para la empresa, cubriendo responsabilidad civil, daños a terceros, y seguro de vida para empleados clave. Vigencia anual con renovación automática.',
    entities: [
      { type: 'organization', value: 'Seguros Universales S.A.', confidence: 0.98, page: 1 },
      { type: 'date', value: '1 de Enero de 2024', confidence: 0.99, page: 1 },
      { type: 'date', value: '31 de Diciembre de 2024', confidence: 0.99, page: 1 },
      { type: 'amount', value: '$5,000,000.00 USD', confidence: 0.97, page: 4 },
      { type: 'amount', value: '$85,000.00 USD/año', confidence: 0.96, page: 5 },
      { type: 'phone', value: '+52 800 123 4567', confidence: 0.98, page: 22 },
    ],
    keyData: {
      'Número de Póliza': 'POL-2024-789456',
      'Aseguradora': 'Seguros Universales S.A.',
      'Cobertura Máxima': '$5,000,000.00 USD',
      'Prima Anual': '$85,000.00 USD',
      'Deducible': '$10,000.00 USD',
      'Vigencia': '01/01/2024 - 31/12/2024',
    },
    sentiment: 'neutral',
    language: 'Español',
    wordCount: 8901,
    topics: ['Seguros', 'Póliza', 'Cobertura', 'Protección'],
    analyzedAt: '2024-01-08T10:15:00Z',
  },
};

export const mockReports: Report[] = [
  {
    id: '1',
    name: 'Resumen Ejecutivo - Enero 2024',
    type: 'summary',
    documentIds: ['1', '2', '3'],
    createdAt: '2024-01-16T10:00:00Z',
    status: 'ready',
  },
  {
    id: '2',
    name: 'Análisis de Entidades Financieras',
    type: 'financial',
    documentIds: ['2', '3'],
    createdAt: '2024-01-15T14:30:00Z',
    status: 'ready',
  },
  {
    id: '3',
    name: 'Extracción de Datos - Contratos',
    type: 'entities',
    documentIds: ['1', '7'],
    createdAt: '2024-01-14T09:15:00Z',
    status: 'ready',
  },
  {
    id: '4',
    name: 'Reporte Personalizado - Q4',
    type: 'custom',
    documentIds: ['3', '5'],
    createdAt: '2024-01-13T16:45:00Z',
    status: 'generating',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalDocuments: 8,
  processedDocuments: 6,
  pendingDocuments: 2,
  totalReports: 4,
  entitiesExtracted: 47,
  storageUsed: 21.5,
};

// In-memory store for runtime data
let documentsStore = [...mockDocuments];
let reportsStore = [...mockReports];
let analysisStore = { ...mockAnalysisResults };

export const getDocuments = () => documentsStore;
export const getDocument = (id: string) => documentsStore.find(d => d.id === id);
export const addDocument = (doc: Document) => {
  documentsStore = [doc, ...documentsStore];
  return doc;
};
export const updateDocument = (id: string, updates: Partial<Document>) => {
  documentsStore = documentsStore.map(d => d.id === id ? { ...d, ...updates } : d);
  return documentsStore.find(d => d.id === id);
};
export const deleteDocument = (id: string) => {
  documentsStore = documentsStore.filter(d => d.id !== id);
};

export const getReports = () => reportsStore;
export const getReport = (id: string) => reportsStore.find(r => r.id === id);
export const addReport = (report: Report) => {
  reportsStore = [report, ...reportsStore];
  return report;
};

export const getAnalysis = (documentId: string) => analysisStore[documentId];
export const setAnalysis = (documentId: string, analysis: AnalysisResult) => {
  analysisStore[documentId] = analysis;
};

export const getStats = (): DashboardStats => ({
  totalDocuments: documentsStore.length,
  processedDocuments: documentsStore.filter(d => d.status === 'completed').length,
  pendingDocuments: documentsStore.filter(d => d.status === 'pending' || d.status === 'processing').length,
  totalReports: reportsStore.length,
  entitiesExtracted: Object.values(analysisStore).reduce((acc, a) => acc + a.entities.length, 0),
  storageUsed: documentsStore.reduce((acc, d) => acc + d.size, 0) / (1024 * 1024),
});
