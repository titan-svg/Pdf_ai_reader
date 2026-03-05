'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import StatsCard from '@/components/StatsCard';
import DocumentCard from '@/components/DocumentCard';
import { Document, DashboardStats } from '@/lib/types';
import {
  DocumentIcon,
  CheckCircleIcon,
  ClockIcon,
  ChartIcon,
  SparklesIcon,
  DatabaseIcon,
  ArrowRightIcon,
  PlusIcon,
} from '@/components/Icons';

export default function Dashboard() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/documents');
        const data = await response.json();
        setDocuments(data.documents);
        setStats(data.stats);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const recentDocuments = documents.slice(0, 4);

  if (loading) {
    return (
      <div className="space-y-8">
        {/* Stats skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="animate-shimmer h-4 w-20 rounded mb-4" />
              <div className="animate-shimmer h-8 w-16 rounded mb-2" />
              <div className="animate-shimmer h-3 w-24 rounded" />
            </div>
          ))}
        </div>
        {/* Documents skeleton */}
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
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 text-white"
      >
        <div className="relative z-10">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2">
            Bienvenido al Sistema de Análisis IA
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-xl mb-4 sm:mb-6">
            Carga tus documentos PDF y deja que nuestra inteligencia artificial extraiga datos relevantes,
            genere resúmenes y cree reportes automatizados.
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-blue-600 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:bg-blue-50 transition-colors shadow-lg shadow-blue-900/30"
          >
            <PlusIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden xs:inline">Subir nuevo documento</span>
            <span className="xs:hidden">Subir PDF</span>
          </Link>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 sm:w-64 h-32 sm:h-64 bg-blue-500/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/2 w-24 sm:w-48 h-24 sm:h-48 bg-indigo-500/30 rounded-full blur-3xl translate-y-1/2" />
        <div className="absolute top-4 sm:top-8 right-4 sm:right-8 opacity-20">
          <SparklesIcon className="w-16 sm:w-24 lg:w-32 h-16 sm:h-24 lg:h-32" />
        </div>
      </motion.div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
          <StatsCard
            title="Total Documentos"
            value={stats.totalDocuments}
            icon={<DocumentIcon className="w-7 h-7 text-white" />}
            color="blue"
            trend={{ value: 12, isPositive: true }}
            delay={0}
          />
          <StatsCard
            title="Procesados"
            value={stats.processedDocuments}
            icon={<CheckCircleIcon className="w-7 h-7 text-white" />}
            color="green"
            delay={0.1}
          />
          <StatsCard
            title="Pendientes"
            value={stats.pendingDocuments}
            icon={<ClockIcon className="w-7 h-7 text-white" />}
            color="orange"
            delay={0.2}
          />
          <StatsCard
            title="Reportes"
            value={stats.totalReports}
            icon={<ChartIcon className="w-7 h-7 text-white" />}
            color="purple"
            delay={0.3}
          />
          <StatsCard
            title="Entidades"
            value={stats.entitiesExtracted}
            subtitle="Extraídas por IA"
            icon={<SparklesIcon className="w-7 h-7 text-white" />}
            color="pink"
            delay={0.4}
          />
          <StatsCard
            title="Almacenamiento"
            value={`${stats.storageUsed.toFixed(1)} MB`}
            icon={<DatabaseIcon className="w-7 h-7 text-white" />}
            color="blue"
            delay={0.5}
          />
        </div>
      )}

      {/* Recent Documents */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Documentos Recientes</h3>
            <p className="text-sm text-slate-500">Últimos archivos cargados y procesados</p>
          </div>
          <Link
            href="/documents"
            className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl font-medium transition-colors"
          >
            Ver todos
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {recentDocuments.map((doc, index) => (
            <DocumentCard key={doc.id} document={doc} index={index} />
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
      >
        <Link
          href="/upload"
          className="group relative overflow-hidden bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/25">
              <PlusIcon className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
              Cargar Documentos
            </h4>
            <p className="text-sm text-slate-500">
              Arrastra y suelta tus PDFs para comenzar el análisis
            </p>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100/50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
        </Link>

        <Link
          href="/reports"
          className="group relative overflow-hidden bg-white rounded-2xl p-6 border border-slate-200 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/25">
              <ChartIcon className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-slate-900 mb-1 group-hover:text-purple-600 transition-colors">
              Generar Reportes
            </h4>
            <p className="text-sm text-slate-500">
              Crea informes estructurados a partir de tus documentos
            </p>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100/50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
        </Link>

        <Link
          href="/documents"
          className="group relative overflow-hidden bg-white rounded-2xl p-6 border border-slate-200 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300"
        >
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/25">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-semibold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">
              Ver Análisis IA
            </h4>
            <p className="text-sm text-slate-500">
              Explora los datos extraídos automáticamente
            </p>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-100/50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
        </Link>
      </motion.div>
    </div>
  );
}
