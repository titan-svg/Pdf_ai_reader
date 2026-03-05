'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Document } from '@/lib/types';
import {
  DocumentIcon,
  EyeIcon,
  TrashIcon,
  SparklesIcon,
  ClockIcon,
  CheckCircleIcon,
  LoaderIcon,
  ExclamationIcon
} from './Icons';

interface DocumentCardProps {
  document: Document;
  onDelete?: (id: string) => void;
  index?: number;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

const statusConfig = {
  pending: {
    icon: ClockIcon,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    label: 'Pendiente',
  },
  processing: {
    icon: LoaderIcon,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    label: 'Procesando',
  },
  completed: {
    icon: CheckCircleIcon,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    label: 'Completado',
  },
  failed: {
    icon: ExclamationIcon,
    color: 'text-red-500',
    bg: 'bg-red-50',
    label: 'Error',
  },
};

export default function DocumentCard({ document, onDelete, index = 0 }: DocumentCardProps) {
  const status = statusConfig[document.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      className="group bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-3 sm:p-5 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        {/* PDF Icon */}
        <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/20">
          <DocumentIcon className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-sm sm:text-base text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                {document.name}
              </h3>
              <div className="flex items-center gap-2 sm:gap-3 mt-1 text-xs sm:text-sm text-slate-500">
                <span>{formatFileSize(document.size)}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span>{document.pages} pág.</span>
              </div>
            </div>

            {/* Status Badge */}
            <div className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-medium ${status.bg} ${status.color} self-start mt-1 sm:mt-0`}>
              <StatusIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden xs:inline">{status.label}</span>
            </div>
          </div>

          {/* Date */}
          <p className="mt-2 sm:mt-3 text-xs text-slate-400 hidden sm:block">
            Subido {format(new Date(document.uploadedAt), "d 'de' MMMM, yyyy 'a las' HH:mm", { locale: es })}
          </p>
          <p className="mt-2 text-xs text-slate-400 sm:hidden">
            {format(new Date(document.uploadedAt), "d MMM yyyy", { locale: es })}
          </p>

          {/* Actions - Always visible on mobile, hover on desktop */}
          <div className="flex flex-wrap items-center gap-2 mt-3 sm:mt-4 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
            <Link
              href={`/documents/${document.id}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-colors"
            >
              <EyeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Ver detalles</span>
              <span className="xs:hidden">Ver</span>
            </Link>

            {document.status === 'completed' && (
              <Link
                href={`/documents/${document.id}`}
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium shadow-lg shadow-blue-500/25 transition-all"
              >
                <SparklesIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Ver análisis IA</span>
                <span className="sm:hidden">IA</span>
              </Link>
            )}

            {onDelete && (
              <button
                onClick={() => onDelete(document.id)}
                className="p-1.5 sm:p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg sm:rounded-xl transition-colors ml-auto sm:ml-0"
              >
                <TrashIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
