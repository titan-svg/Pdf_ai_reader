'use client';

import { motion } from 'framer-motion';
import { AnalysisResult, ExtractedEntity } from '@/lib/types';
import {
  SparklesIcon,
  UserIcon,
  BuildingIcon,
  CalendarIcon,
  CurrencyIcon,
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  TagIcon,
} from './Icons';

interface AnalysisResultsProps {
  analysis: AnalysisResult;
}

const entityIcons: Record<ExtractedEntity['type'], React.FC<{ className?: string }>> = {
  person: UserIcon,
  organization: BuildingIcon,
  date: CalendarIcon,
  amount: CurrencyIcon,
  location: MapPinIcon,
  email: EnvelopeIcon,
  phone: PhoneIcon,
};

const entityColors: Record<ExtractedEntity['type'], { bg: string; text: string; border: string }> = {
  person: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  organization: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  date: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  amount: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  location: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  email: { bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200' },
  phone: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
};

const entityLabels: Record<ExtractedEntity['type'], string> = {
  person: 'Persona',
  organization: 'Organización',
  date: 'Fecha',
  amount: 'Monto',
  location: 'Ubicación',
  email: 'Correo',
  phone: 'Teléfono',
};

export default function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const groupedEntities = analysis.entities.reduce((acc, entity) => {
    if (!acc[entity.type]) acc[entity.type] = [];
    acc[entity.type].push(entity);
    return acc;
  }, {} as Record<string, ExtractedEntity[]>);

  return (
    <div className="space-y-8">
      {/* Summary Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25">
            <SparklesIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-2">Resumen del Documento</h3>
            <p className="text-slate-600 leading-relaxed">{analysis.summary}</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: 'Idioma', value: analysis.language },
          { label: 'Palabras', value: analysis.wordCount.toLocaleString() },
          { label: 'Entidades', value: analysis.entities.length },
          { label: 'Sentimiento', value: analysis.sentiment === 'positive' ? 'Positivo' : analysis.sentiment === 'negative' ? 'Negativo' : 'Neutral' },
        ].map((stat, index) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-4 border border-slate-200 text-center"
          >
            <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
            <p className="text-lg font-bold text-slate-800">{stat.value}</p>
          </div>
        ))}
      </motion.div>

      {/* Key Data */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-semibold text-slate-800">Datos Clave Extraídos</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {Object.entries(analysis.keyData).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <span className="text-slate-600">{key}</span>
              <span className="font-medium text-slate-900">{value}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Extracted Entities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-semibold text-slate-800">Entidades Identificadas</h3>
        </div>
        <div className="p-6 space-y-6">
          {Object.entries(groupedEntities).map(([type, entities], groupIndex) => {
            const Icon = entityIcons[type as ExtractedEntity['type']];
            const colors = entityColors[type as ExtractedEntity['type']];
            const label = entityLabels[type as ExtractedEntity['type']];

            return (
              <motion.div
                key={type}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + groupIndex * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-8 h-8 rounded-lg ${colors.bg} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${colors.text}`} />
                  </div>
                  <h4 className="font-medium text-slate-700">{label}s</h4>
                  <span className="text-xs text-slate-400 ml-auto">{entities.length} encontrados</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {entities.map((entity, index) => (
                    <motion.div
                      key={`${entity.value}-${index}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${colors.bg} ${colors.border}`}
                    >
                      <span className={`text-sm font-medium ${colors.text}`}>{entity.value}</span>
                      <span className="text-xs text-slate-400">
                        {Math.round(entity.confidence * 100)}%
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-semibold text-slate-800">Temas Detectados</h3>
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-2">
            {analysis.topics.map((topic, index) => (
              <motion.span
                key={topic}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-slate-100 to-slate-50 rounded-full border border-slate-200"
              >
                <TagIcon className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-700">{topic}</span>
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
