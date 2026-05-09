'use client';

import { useEffect, useState } from 'react';
import { Loader2, Briefcase } from 'lucide-react';
import { PROCESSING_MESSAGES } from '@/utils/constants';
import { shortId } from '@/utils/formatters';

export default function ProcessingStatus({ cvId, jobsFound }) {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % PROCESSING_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center gap-8 py-6">
      {/* Pulsing ring */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-28 h-28 rounded-full border-2 border-indigo-400/20 animate-ping" />
        <div className="absolute w-20 h-20 rounded-full border-2 border-indigo-400/30 animate-pulse" />
        <div className="w-16 h-16 rounded-full bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center">
        <p className="text-xl font-semibold text-white mb-2">Analyzing Your CV</p>
        <p className="text-sm text-indigo-300 font-medium transition-all duration-500">
          {PROCESSING_MESSAGES[msgIndex]}
        </p>
      </div>

      {/* CV ID */}
      <div className="px-4 py-2 rounded-lg bg-slate-800/60 border border-slate-700">
        <p className="text-xs text-muted">
          CV ID: <span className="text-slate-300 font-mono">{shortId(cvId)}</span>
        </p>
      </div>

      {/* Jobs counter */}
      <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-slate-800/40 border border-slate-700">
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <Briefcase className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <p className="text-2xl font-bold text-white">{jobsFound}</p>
          <p className="text-xs text-muted">Jobs found so far</p>
        </div>
      </div>

      {/* Progress steps */}
      <div className="flex gap-1.5">
        {PROCESSING_MESSAGES.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === msgIndex
                ? 'w-8 bg-indigo-400'
                : i < msgIndex
                ? 'w-3 bg-indigo-600'
                : 'w-3 bg-slate-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
