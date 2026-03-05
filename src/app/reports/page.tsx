'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReportCard from '@/components/ReportCard';
import { Report, Document } from '@/lib/types';
import {
  ChartIcon,
  PlusIcon,
  FolderIcon,
  XMarkIcon,
  DocumentIcon,
  CheckCircleIcon,
} from '@/components/Icons';

type ReportType = 'summary' | 'entities' | 'financial' | 'custom';

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newReport, setNewReport] = useState({
    name: '',
    type: 'summary' as ReportType,
    documentIds: [] as string[],
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [reportsRes, docsRes] = await Promise.all([
          fetch('/api/reports'),
          fetch('/api/documents'),
        ]);
        const reportsData = await reportsRes.json();
        const docsData = await docsRes.json();
        setReports(reportsData.reports);
        setDocuments(docsData.documents.filter((d: Document) => d.status === 'completed'));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const handleCreateReport = async () => {
    if (!newReport.name || newReport.documentIds.length === 0) return;

    setCreating(true);
    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReport),
      });
      const report = await response.json();
      setReports(prev => [report, ...prev]);
      setShowModal(false);
      setNewReport({ name: '', type: 'summary', documentIds: [] });
    } catch (error) {
      console.error('Error creating report:', error);
    } finally {
      setCreating(false);
    }
  };

  const toggleDocument = (id: string) => {
    setNewReport(prev => ({
      ...prev,
      documentIds: prev.documentIds.includes(id)
        ? prev.documentIds.filter(d => d !== id)
        : [...prev.documentIds, id],
    }));
  };

  const reportTypes: { key: ReportType; label: string; description: string }[] = [
    { key: 'summary', label: 'Resumen Ejecutivo', description: 'Resumen general de los documentos' },
    { key: 'entities', label: 'Extracción de Entidades', description: 'Lista de todas las entidades encontradas' },
    { key: 'financial', label: 'Análisis Financiero', description: 'Datos financieros y montos' },
    { key: 'custom', label: 'Personalizado', description: 'Reporte con configuración personalizada' },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="animate-shimmer h-10 w-48 rounded-xl" />
          <div className="animate-shimmer h-12 w-40 rounded-xl" />
        </div>
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="animate-shimmer w-14 h-14 rounded-xl" />
                <div className="flex-1">
                  <div className="animate-shimmer h-5 w-48 rounded mb-2" />
                  <div className="animate-shimmer h-4 w-32 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-slate-500">
            {reports.length} reporte{reports.length !== 1 ? 's' : ''} generado{reports.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-all"
        >
          <PlusIcon className="w-5 h-5" />
          Nuevo Reporte
        </button>
      </div>

      {/* Reports List */}
      <AnimatePresence mode="wait">
        {reports.length > 0 ? (
          <motion.div
            key="reports"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {reports.map((report, index) => (
              <ReportCard key={report.id} report={report} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-slate-100 flex items-center justify-center mb-6">
              <ChartIcon className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              No hay reportes generados
            </h3>
            <p className="text-slate-500 mb-6 max-w-md">
              Crea tu primer reporte a partir de los documentos analizados
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/25 transition-all"
            >
              <PlusIcon className="w-5 h-5" />
              Crear reporte
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Report Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <ChartIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">Nuevo Reporte</h2>
                    <p className="text-sm text-slate-500">Configura tu reporte personalizado</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
                {/* Report Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nombre del reporte
                  </label>
                  <input
                    type="text"
                    value={newReport.name}
                    onChange={(e) => setNewReport(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Ej: Resumen Mensual - Enero 2024"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Report Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tipo de reporte
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {reportTypes.map((type) => (
                      <button
                        key={type.key}
                        onClick={() => setNewReport(prev => ({ ...prev, type: type.key }))}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          newReport.type === type.key
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <p className={`font-medium ${
                          newReport.type === type.key ? 'text-blue-700' : 'text-slate-900'
                        }`}>
                          {type.label}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{type.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Documents */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Seleccionar documentos ({newReport.documentIds.length} seleccionados)
                  </label>
                  {documents.length > 0 ? (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {documents.map((doc) => (
                        <button
                          key={doc.id}
                          onClick={() => toggleDocument(doc.id)}
                          className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                            newReport.documentIds.includes(doc.id)
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            newReport.documentIds.includes(doc.id)
                              ? 'bg-blue-500'
                              : 'bg-slate-100'
                          }`}>
                            {newReport.documentIds.includes(doc.id) ? (
                              <CheckCircleIcon className="w-5 h-5 text-white" />
                            ) : (
                              <DocumentIcon className="w-5 h-5 text-slate-400" />
                            )}
                          </div>
                          <div className="flex-1 text-left">
                            <p className={`font-medium truncate ${
                              newReport.documentIds.includes(doc.id) ? 'text-blue-700' : 'text-slate-900'
                            }`}>
                              {doc.name}
                            </p>
                            <p className="text-xs text-slate-500">{doc.pages} páginas</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-slate-50 rounded-xl">
                      <FolderIcon className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                      <p className="text-sm text-slate-500">
                        No hay documentos analizados disponibles
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-100 bg-slate-50">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-slate-600 hover:text-slate-800 font-medium rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleCreateReport}
                  disabled={!newReport.name || newReport.documentIds.length === 0 || creating}
                  className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {creating ? 'Creando...' : 'Crear Reporte'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
