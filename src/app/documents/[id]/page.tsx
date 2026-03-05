'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import Link from 'next/link';
import AnalysisResults from '@/components/AnalysisResults';
import { Document, AnalysisResult } from '@/lib/types';
import {
  DocumentIcon,
  ArrowRightIcon,
  DownloadIcon,
  TrashIcon,
  SparklesIcon,
  RefreshIcon,
  LoaderIcon,
  CheckCircleIcon,
  ClockIcon,
} from '@/components/Icons';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

export default function DocumentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [document, setDocument] = useState<Document | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    async function fetchDocument() {
      try {
        const response = await fetch(`/api/documents/${id}`);
        if (!response.ok) {
          router.push('/documents');
          return;
        }
        const data = await response.json();
        setDocument(data.document);
        setAnalysis(data.analysis);
      } catch (error) {
        console.error('Error fetching document:', error);
        router.push('/documents');
      } finally {
        setLoading(false);
      }
    }

    fetchDocument();
  }, [id, router]);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentId: id }),
      });
      const data = await response.json();
      setAnalysis(data.analysis);
      setDocument(prev => prev ? { ...prev, status: 'completed' } : null);
    } catch (error) {
      console.error('Error analyzing document:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDelete = async () => {
    if (confirm('¿Estás seguro de que deseas eliminar este documento?')) {
      try {
        await fetch(`/api/documents/${id}`, { method: 'DELETE' });
        router.push('/documents');
      } catch (error) {
        console.error('Error deleting document:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="flex items-start gap-6">
            <div className="animate-shimmer w-20 h-20 rounded-2xl" />
            <div className="flex-1">
              <div className="animate-shimmer h-8 w-64 rounded mb-4" />
              <div className="animate-shimmer h-4 w-48 rounded mb-2" />
              <div className="animate-shimmer h-4 w-32 rounded" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="animate-shimmer h-6 w-48 rounded mb-6" />
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-shimmer h-16 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <h2 className="text-xl font-semibold text-slate-800 mb-2">
          Documento no encontrado
        </h2>
        <Link href="/documents" className="text-blue-600 hover:underline">
          Volver a documentos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/documents" className="hover:text-blue-600 transition-colors">
          Documentos
        </Link>
        <ArrowRightIcon className="w-4 h-4" />
        <span className="text-slate-900 font-medium truncate max-w-xs">
          {document.name}
        </span>
      </div>

      {/* Document Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200"
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* PDF Icon */}
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/25">
            <DocumentIcon className="w-10 h-10 text-white" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">
                  {document.name}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <span>{formatFileSize(document.size)}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span>{document.pages} páginas</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span>
                    Subido {format(new Date(document.uploadedAt), "d 'de' MMMM, yyyy", { locale: es })}
                  </span>
                </div>

                {/* Status */}
                <div className="mt-4">
                  {document.status === 'completed' && (
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">
                      <CheckCircleIcon className="w-4 h-4" />
                      Análisis completado
                    </span>
                  )}
                  {document.status === 'processing' && (
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                      <LoaderIcon className="w-4 h-4" />
                      Procesando...
                    </span>
                  )}
                  {document.status === 'pending' && (
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full text-sm font-medium">
                      <ClockIcon className="w-4 h-4" />
                      Pendiente de análisis
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                {!analysis && document.status !== 'processing' && (
                  <button
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50"
                  >
                    {analyzing ? (
                      <>
                        <LoaderIcon className="w-5 h-5" />
                        Analizando...
                      </>
                    ) : (
                      <>
                        <SparklesIcon className="w-5 h-5" />
                        Analizar con IA
                      </>
                    )}
                  </button>
                )}
                {analysis && (
                  <button
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-all disabled:opacity-50"
                  >
                    <RefreshIcon className="w-5 h-5" />
                    Re-analizar
                  </button>
                )}
                <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-all">
                  <DownloadIcon className="w-5 h-5" />
                  Descargar
                </button>
                <button
                  onClick={handleDelete}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-all"
                >
                  <TrashIcon className="w-5 h-5" />
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Analysis Results */}
      {analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100"
        >
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center animate-pulse-glow">
                <SparklesIcon className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-2 -right-2">
                <LoaderIcon className="w-8 h-8 text-indigo-500" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              Analizando documento con IA
            </h3>
            <p className="text-slate-600 max-w-md">
              Estamos extrayendo información relevante, identificando entidades y generando un resumen del documento...
            </p>
          </div>
        </motion.div>
      )}

      {analysis && !analyzing && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AnalysisResults analysis={analysis} />
        </motion.div>
      )}

      {!analysis && !analyzing && document.status === 'pending' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 border border-slate-200 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <SparklesIcon className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800 mb-2">
            Este documento aún no ha sido analizado
          </h3>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">
            Haz clic en &quot;Analizar con IA&quot; para extraer automáticamente información relevante del documento
          </p>
          <button
            onClick={handleAnalyze}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-all"
          >
            <SparklesIcon className="w-5 h-5" />
            Comenzar análisis
          </button>
        </motion.div>
      )}
    </div>
  );
}
