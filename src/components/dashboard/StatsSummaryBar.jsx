'use client';

import { Briefcase, Wifi, MapPin, Star, Globe } from 'lucide-react';

const statItems = [
  {
    key: 'total_jobs',
    label: 'Total Jobs',
    icon: Briefcase,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10 border-indigo-500/20',
  },
  {
    key: 'Remote_Pakistan',
    label: 'Remote 🇵🇰',
    icon: Wifi,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
  },
  {
    key: 'Remote_International',
    label: 'Remote 🌍',
    icon: Globe,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    key: 'Physical_Pakistan',
    label: 'Physical 🇵🇰',
    icon: MapPin,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
  },
  {
    key: 'perfect_matches',
    label: 'Perfect Matches',
    icon: Star,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10 border-yellow-500/20',
  },
];

export default function StatsSummaryBar({ summary }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {statItems.map(({ key, label, icon: Icon, color, bg }) => (
        <div
          key={key}
          className="rounded-xl bg-slate-900 border border-slate-800 p-5 flex flex-col gap-3 hover:border-slate-700 transition-colors"
        >
          <div className={`w-10 h-10 rounded-lg border ${bg} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${color}`} />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{summary?.[key] ?? 0}</p>
            <p className="text-xs text-muted mt-0.5">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
