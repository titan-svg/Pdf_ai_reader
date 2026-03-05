'use client';

import { useState } from 'react';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { usePathname } from 'next/navigation';

const pageTitles: Record<string, { title: string; subtitle?: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Resumen general del sistema' },
  '/documents': { title: 'Documentos', subtitle: 'Gestiona tus archivos PDF' },
  '/upload': { title: 'Subir PDF', subtitle: 'Carga nuevos documentos para analizar' },
  '/reports': { title: 'Reportes', subtitle: 'Informes generados por IA' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isDocumentDetail = pathname.startsWith('/documents/');
  const pageInfo = isDocumentDetail
    ? { title: 'Detalle del Documento', subtitle: 'Análisis y datos extraídos' }
    : pageTitles[pathname] || { title: 'PDF AI Reader' };

  return (
    <html lang="es">
      <head>
        <title>PDF AI Reader - Análisis Inteligente de Documentos</title>
        <meta name="description" content="Sistema de lectura y análisis de PDFs con Inteligencia Artificial" />
      </head>
      <body className="antialiased">
        <div className="flex min-h-screen bg-slate-50">
          {/* Sidebar */}
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Main Content */}
          <div className="flex-1 flex flex-col min-w-0">
            <Header
              onMenuClick={() => setSidebarOpen(true)}
              title={pageInfo.title}
              subtitle={pageInfo.subtitle}
            />
            <main className="flex-1 p-4 lg:p-8 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
