'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Sparkles,
  LayoutDashboard,
  Star,
  MessageSquare,
  Upload,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { shortId } from '@/utils/formatters';
import toast from 'react-hot-toast';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Top Matches', icon: Star, path: '/recommendations' },
  { label: 'AI Chat', icon: MessageSquare, path: '/chat' },
];

export default function Sidebar() {
  const { cvId } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  function handleNav(path) {
    if (!cvId) {
      toast.error('Upload a CV first');
      return;
    }
    router.push(`${path}/${cvId}`);
  }

  function isActive(path) {
    return pathname.startsWith(path);
  }

  return (
    <aside className="w-60 min-h-screen bg-slate-900 border-r border-slate-800 flex flex-col py-6 px-3">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 px-3 mb-8 group">
        <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
          <Sparkles className="w-4 h-4 text-indigo-400" />
        </div>
        <span className="font-bold text-base text-white">
          Job<span className="text-indigo-400">Scout</span> AI
        </span>
      </Link>

      {/* CV ID */}
      {cvId && (
        <div className="mx-3 mb-6 px-3 py-2.5 rounded-lg bg-indigo-500/5 border border-indigo-500/20">
          <p className="text-xs text-muted uppercase tracking-wider mb-1">Active CV</p>
          <p className="text-xs text-indigo-300 font-mono">{shortId(cvId)}</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ label, icon: Icon, path }) => {
          const active = isActive(path);
          return (
            <button
              key={path}
              onClick={() => handleNav(path)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all w-full text-left group ${
                active
                  ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-indigo-400' : ''}`} />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight className="w-3 h-3 text-indigo-400" />}
            </button>
          );
        })}
      </nav>

      {/* Upload new CV */}
      <div className="mt-auto px-0">
        <Link
          href="/upload"
          className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800/70 transition-all"
        >
          <Upload className="w-4 h-4" />
          Upload New CV
        </Link>
      </div>
    </aside>
  );
}
