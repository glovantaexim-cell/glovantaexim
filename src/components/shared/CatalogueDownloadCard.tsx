'use client';

import { Download, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';

interface CatalogueDownloadCardProps {
  title: string;
  description: string;
  size: string;
  downloadUrl: string;
  variant?: 'default' | 'compact';
}

export default function CatalogueDownloadCard({
  title,
  description,
  size,
  downloadUrl,
  variant = 'default',
}: CatalogueDownloadCardProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDownload = () => {
    window.open(downloadUrl, '_blank');
  };

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
          <FileText className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-slate-900 truncate">{title}</h4>
          <p className="text-xs text-slate-500 mt-0.5">{size}</p>
        </div>
        {mounted && (
          <button
            onClick={handleDownload}
            className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
        <FileText className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <p className="mt-2 text-xs font-semibold text-slate-400">{size}</p>
      {mounted && (
        <button
          onClick={handleDownload}
          className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          <Download className="h-4 w-4" />
          Download Catalogue
        </button>
      )}
    </div>
  );
}
