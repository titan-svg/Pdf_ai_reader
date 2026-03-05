'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadIcon, DocumentIcon, XMarkIcon, CheckCircleIcon, LoaderIcon } from './Icons';

interface UploadedFile {
  id: string;
  file: File;
  progress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
}

interface UploadZoneProps {
  onUpload: (files: File[]) => Promise<void>;
}

export default function UploadZone({ onUpload }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const simulateUpload = useCallback(async (uploadedFiles: UploadedFile[]) => {
    for (const file of uploadedFiles) {
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100));
        setFiles(prev =>
          prev.map(f =>
            f.id === file.id
              ? { ...f, progress, status: progress < 100 ? 'uploading' : 'processing' }
              : f
          )
        );
      }

      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      setFiles(prev =>
        prev.map(f =>
          f.id === file.id ? { ...f, status: 'completed' } : f
        )
      );
    }

    await onUpload(uploadedFiles.map(f => f.file));
  }, [onUpload]);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      file => file.type === 'application/pdf'
    );

    if (droppedFiles.length > 0) {
      const newFiles: UploadedFile[] = droppedFiles.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        progress: 0,
        status: 'uploading',
      }));

      setFiles(prev => [...prev, ...newFiles]);
      await simulateUpload(newFiles);
    }
  }, [simulateUpload]);

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []).filter(
      file => file.type === 'application/pdf'
    );

    if (selectedFiles.length > 0) {
      const newFiles: UploadedFile[] = selectedFiles.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        progress: 0,
        status: 'uploading',
      }));

      setFiles(prev => [...prev, ...newFiles]);
      await simulateUpload(newFiles);
    }
  }, [simulateUpload]);

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        animate={{
          scale: isDragging ? 1.02 : 1,
          borderColor: isDragging ? 'rgb(59, 130, 246)' : 'rgb(226, 232, 240)',
        }}
        className={`relative border-2 border-dashed rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 text-center transition-colors ${
          isDragging
            ? 'bg-blue-50 border-blue-500'
            : 'bg-slate-50/50 border-slate-300 hover:border-blue-400 hover:bg-blue-50/50'
        }`}
      >
        <input
          type="file"
          accept=".pdf"
          multiple
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <motion.div
          animate={{ y: isDragging ? -10 : 0 }}
          className="flex flex-col items-center"
        >
          <div className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-2xl sm:rounded-3xl flex items-center justify-center mb-4 sm:mb-6 transition-colors ${
            isDragging
              ? 'bg-blue-500 shadow-lg shadow-blue-500/30'
              : 'bg-gradient-to-br from-slate-200 to-slate-300'
          }`}>
            <UploadIcon className={`w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 ${isDragging ? 'text-white' : 'text-slate-500'}`} />
          </div>

          <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-slate-800 mb-1 sm:mb-2">
            {isDragging ? 'Suelta los archivos aquí' : 'Arrastra y suelta tus PDFs'}
          </h3>
          <p className="text-sm sm:text-base text-slate-500 mb-2 sm:mb-4">
            o haz clic para seleccionar archivos
          </p>
          <p className="text-xs sm:text-sm text-slate-400">
            Soporta archivos PDF hasta 50MB
          </p>
        </motion.div>

        {/* Decorative elements - Hidden on mobile */}
        <div className="hidden sm:block absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-slate-300 rounded-tl-lg" />
        <div className="hidden sm:block absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-slate-300 rounded-tr-lg" />
        <div className="hidden sm:block absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-slate-300 rounded-bl-lg" />
        <div className="hidden sm:block absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-slate-300 rounded-br-lg" />
      </motion.div>

      {/* Uploaded Files List */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <h4 className="text-sm font-semibold text-slate-700">
              Archivos ({files.length})
            </h4>

            {files.map((file, index) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm"
              >
                {/* File Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center flex-shrink-0">
                  <DocumentIcon className="w-6 h-6 text-white" />
                </div>

                {/* File Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 truncate">
                    {file.file.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-slate-500">
                      {(file.file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                    <span className="text-slate-300">•</span>
                    <p className="text-xs text-slate-500">
                      {file.status === 'uploading' && `Subiendo ${file.progress}%`}
                      {file.status === 'processing' && 'Analizando con IA...'}
                      {file.status === 'completed' && 'Completado'}
                      {file.status === 'error' && 'Error'}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  {(file.status === 'uploading' || file.status === 'processing') && (
                    <div className="mt-2 w-full bg-slate-100 rounded-full h-1.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: file.status === 'processing' ? '100%' : `${file.progress}%`,
                        }}
                        className={`h-1.5 rounded-full ${
                          file.status === 'processing'
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse'
                            : 'bg-blue-500'
                        }`}
                      />
                    </div>
                  )}
                </div>

                {/* Status Icon / Actions */}
                <div className="flex-shrink-0">
                  {file.status === 'uploading' && (
                    <LoaderIcon className="w-6 h-6 text-blue-500" />
                  )}
                  {file.status === 'processing' && (
                    <div className="relative">
                      <LoaderIcon className="w-6 h-6 text-indigo-500" />
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full animate-ping" />
                    </div>
                  )}
                  {file.status === 'completed' && (
                    <CheckCircleIcon className="w-6 h-6 text-emerald-500" />
                  )}
                  {file.status !== 'uploading' && file.status !== 'processing' && (
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <XMarkIcon className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
