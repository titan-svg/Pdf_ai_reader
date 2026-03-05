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
      className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        {/* PDF Icon */}
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/20">
          <DocumentIcon className="w-7 h-7 text-white" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                {document.name}
              </h3>
              <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                <span>{formatFileSize(document.size)}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span>{document.pages} páginas</span>
              </div>
            </div>

            {/* Status Badge */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
              <StatusIcon className="w-3.5 h-3.5" />
              <span>{status.label}</span>
            </div>
          </div>

          {/* Date */}
          <p className="mt-3 text-xs text-slate-400">
            Subido {format(new Date(document.uploadedAt), "d 'de' MMMM, yyyy 'a las' HH:mm", { locale: es })}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Link
              href={`/documents/${document.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors"
            >
              <EyeIcon className="w-4 h-4" />
              Ver detalles
            </Link>

            {document.status === 'completed' && (
              <Link
                href={`/documents/${document.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl text-sm font-medium shadow-lg shadow-blue-500/25 transition-all"
              >
                <SparklesIcon className="w-4 h-4" />
                Ver análisis IA
              </Link>
            )}

            {onDelete && (
              <button
                onClick={() => onDelete(document.id)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
