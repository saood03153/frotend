'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Upload, LayoutDashboard, Star, MessageSquare } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { cvId } = useApp();
  const router = useRouter();

  function handleProtectedLink(path) {
    if (!cvId) {
      toast.error('Upload a CV first');
      return;
    }
    router.push(path);
  }

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 group-hover:border-indigo-400/40 transition-colors">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            Job<span className="text-indigo-400">Scout</span> AI
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          <Link
            href="/upload"
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all"
          >
            <Upload className="w-4 h-4" />
            Upload
          </Link>

          <button
            onClick={() => handleProtectedLink(`/dashboard/${cvId}`)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all"
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>

          <button
            onClick={() => handleProtectedLink(`/recommendations/${cvId}`)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all"
          >
            <Star className="w-4 h-4" />
            Top Matches
          </button>

          <button
            onClick={() => handleProtectedLink(`/chat/${cvId}`)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            Chat
          </button>
        </div>
      </div>
    </nav>
  );
}
