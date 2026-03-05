'use client';

import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Report } from '@/lib/types';
import {
  ChartIcon,
  DownloadIcon,
  EyeIcon,
  LoaderIcon,
  CheckCircleIcon,
  ExclamationIcon,
  DocumentIcon,
} from './Icons';

interface ReportCardProps {
  report: Report;
  index?: number;
}

const typeConfig = {
  summary: {
    label: 'Resumen',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    text: 'text-blue-600',
  },
  entities: {
    label: 'Entidades',
    color: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50',
    text: 'text-purple-600',
  },
  financial: {
    label: 'Financiero',
    color: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
  },
  custom: {
    label: 'Personalizado',
    color: 'from-orange-500 to-orange-600',
    bg: 'bg-orange-50',
    text: 'text-orange-600',
  },
};

const statusConfig = {
  generating: {
    icon: LoaderIcon,
    label: 'Generando...',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  ready: {
    icon: CheckCircleIcon,
    label: 'Listo',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  failed: {
    icon: ExclamationIcon,
    label: 'Error',
    color: 'text-red-500',
    bg: 'bg-red-50',
  },
};

export default function ReportCard({ report, index = 0 }: ReportCardProps) {
  const type = typeConfig[report.type];
  const status = statusConfig[report.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
          <ChartIcon className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                {report.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${type.bg} ${type.text}`}>
                  {type.label}
                </span>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                  <StatusIcon className="w-3 h-3" />
                  {status.label}
                </span>
              </div>
            </div>
          </div>

          {/* Documents included */}
          <div className="flex items-center gap-2 text-sm text-slate-500 mt-3">
            <DocumentIcon className="w-4 h-4" />
            <span>{report.documentIds.length} documento{report.documentIds.length !== 1 ? 's' : ''} incluido{report.documentIds.length !== 1 ? 's' : ''}</span>
          </div>

          {/* Date */}
          <p className="mt-2 text-xs text-slate-400">
            Creado {format(new Date(report.createdAt), "d 'de' MMMM, yyyy 'a las' HH:mm", { locale: es })}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {report.status === 'ready' && (
              <>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
                  <EyeIcon className="w-4 h-4" />
                  Ver reporte
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl text-sm font-medium shadow-lg shadow-blue-500/25 transition-all">
                  <DownloadIcon className="w-4 h-4" />
                  Descargar
                </button>
              </>
            )}
            {report.status === 'generating' && (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <LoaderIcon className="w-4 h-4" />
                <span>Generando reporte...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
