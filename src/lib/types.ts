export interface Document {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  pages: number;
  thumbnail?: string;
}

export interface ExtractedEntity {
  type: 'person' | 'organization' | 'date' | 'amount' | 'location' | 'email' | 'phone';
  value: string;
  confidence: number;
  page: number;
}

export interface AnalysisResult {
  documentId: string;
  summary: string;
  entities: ExtractedEntity[];
  keyData: Record<string, string>;
  sentiment: 'positive' | 'neutral' | 'negative';
  language: string;
  wordCount: number;
  topics: string[];
  analyzedAt: string;
}

export interface Report {
  id: string;
  name: string;
  type: 'summary' | 'entities' | 'financial' | 'custom';
  documentIds: string[];
  createdAt: string;
  status: 'generating' | 'ready' | 'failed';
  data?: Record<string, unknown>;
}

export interface DashboardStats {
  totalDocuments: number;
  processedDocuments: number;
  pendingDocuments: number;
  totalReports: number;
  entitiesExtracted: number;
  storageUsed: number;
}
