'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import { formatFileSize } from '@/utils/formatters';

export default function DropZone({ onFileSelect, selectedFile, onClear }) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
  });

  return (
    <div className="w-full">
      {!selectedFile ? (
        <div
          {...getRootProps()}
          className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${
            isDragActive
              ? 'border-indigo-400 bg-indigo-500/10 scale-[1.01]'
              : 'border-slate-700 bg-slate-900/50 hover:border-indigo-500/60 hover:bg-indigo-500/5'
          }`}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-4">
            <div
              className={`p-5 rounded-2xl border transition-colors ${
                isDragActive
                  ? 'border-indigo-400/50 bg-indigo-500/20'
                  : 'border-slate-700 bg-slate-800'
              }`}
            >
              <Upload
                className={`w-10 h-10 ${isDragActive ? 'text-indigo-400' : 'text-slate-500'}`}
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-200 mb-1">
                {isDragActive ? 'Drop your CV here' : 'Drop your CV here or click to browse'}
              </p>
              <p className="text-sm text-muted">Supports PDF and Word (.docx) files</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs text-slate-400">
                PDF
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs text-slate-400">
                DOCX
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/25">
              <FileText className="w-7 h-7 text-emerald-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white truncate">{selectedFile.name}</p>
              <p className="text-sm text-muted mt-0.5">{formatFileSize(selectedFile.size)}</p>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClear();
                }}
                className="p-1.5 rounded-lg hover:bg-slate-700/60 text-slate-500 hover:text-slate-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
