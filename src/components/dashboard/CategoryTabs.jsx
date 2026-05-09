'use client';

import { CATEGORIES, CATEGORY_KEYS } from '@/utils/constants';

export default function CategoryTabs({ activeTab, onChange, summary }) {
  return (
    <div className="flex gap-1 p-1 bg-slate-900/70 rounded-xl border border-slate-800 w-full overflow-x-auto">
      {CATEGORY_KEYS.map((key) => {
        const isActive = activeTab === key;
        const count = summary?.[key] ?? 0;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`flex-1 min-w-max flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-lg shadow-indigo-500/10'
                : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/60'
            }`}
          >
            <span>{CATEGORIES[key].label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-xs font-bold ${
                isActive ? 'bg-indigo-500/30 text-indigo-200' : 'bg-slate-800 text-slate-500'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
