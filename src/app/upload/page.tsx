'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import UploadZone from '@/components/UploadZone';
import { SparklesIcon, DocumentIcon, CheckCircleIcon } from '@/components/Icons';

export default function UploadPage() {
  const router = useRouter();
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleUpload = async (files: File[]) => {
    // Simulate saving documents
    for (const file of files) {
      await fetch('/api/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: file.name,
          size: file.size,
          pages: Math.floor(Math.random() * 30) + 1,
        }),
      });
    }

    setUploadComplete(true);

    // Redirect after a short delay
    setTimeout(() => {
      router.push('/documents');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30 mb-4">
          <DocumentIcon className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Subir Documentos PDF
        </h1>
        <p className="text-slate-500 max-w-md mx-auto">
          Carga tus documentos PDF para que nuestra IA los analice y extraiga información relevante automáticamente
        </p>
      </motion.div>

      {/* Upload Zone */}
      {!uploadComplete ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <UploadZone onUpload={handleUpload} />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-12 text-center border border-emerald-100"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/30 mb-6"
          >
            <CheckCircleIcon className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Documentos cargados exitosamente
          </h2>
          <p className="text-slate-600 mb-4">
            Redirigiendo a la lista de documentos...
          </p>
          <div className="flex justify-center">
            <div className="w-8 h-1 bg-emerald-500 rounded-full animate-pulse" />
          </div>
        </motion.div>
      )}

      {/* Features */}
      {!uploadComplete && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {[
            {
              icon: SparklesIcon,
              title: 'Análisis con IA',
              description: 'Extracción automática de datos y entidades',
              color: 'blue',
            },
            {
              icon: DocumentIcon,
              title: 'Múltiples PDFs',
              description: 'Carga varios documentos a la vez',
              color: 'purple',
            },
            {
              icon: CheckCircleIcon,
              title: 'Procesamiento Rápido',
              description: 'Resultados en segundos',
              color: 'emerald',
            },
          ].map((feature, index) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 border border-slate-200"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                feature.color === 'blue' ? 'from-blue-500 to-blue-600' :
                feature.color === 'purple' ? 'from-purple-500 to-purple-600' :
                'from-emerald-500 to-emerald-600'
              } flex items-center justify-center mb-4 shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">{feature.title}</h3>
              <p className="text-sm text-slate-500">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      )}

      {/* Instructions */}
      {!uploadComplete && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-50 rounded-2xl p-6 border border-slate-200"
        >
          <h3 className="font-semibold text-slate-900 mb-4">Cómo funciona</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: '1', title: 'Subir', desc: 'Arrastra o selecciona tu PDF' },
              { step: '2', title: 'Procesar', desc: 'La IA analiza el contenido' },
              { step: '3', title: 'Extraer', desc: 'Se identifican datos clave' },
              { step: '4', title: 'Reportar', desc: 'Genera informes automáticos' },
            ].map((item, index) => (
              <div key={item.step} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <p className="font-medium text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
