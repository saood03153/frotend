'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Star, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import PerfectMatchCard from '@/components/recommendations/PerfectMatchCard';
import { getRecommendations } from '@/lib/api';
import { useApp } from '@/context/AppContext';

function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-7">
      <div className="flex items-start justify-between mb-5">
        <div className="flex gap-3 flex-1">
          <div className="w-10 h-10 rounded-xl skeleton" />
          <div className="flex flex-col gap-2 flex-1">
            <div className="h-5 w-3/4 rounded skeleton" />
            <div className="h-3 w-1/2 rounded skeleton" />
          </div>
        </div>
        <div className="w-24 h-24 rounded-full skeleton" />
      </div>
      <div className="h-10 w-36 rounded-lg skeleton mb-5" />
      <div className="h-3 w-full rounded skeleton mb-2" />
      <div className="h-3 w-4/5 rounded skeleton mb-6" />
      <div className="flex gap-2 flex-wrap mb-4">
        {[...Array(4)].map((_, i) => <div key={i} className="h-6 w-16 rounded-full skeleton" />)}
      </div>
    </div>
  );
}

export default function RecommendationsPage() {
  const { cv_id } = useParams();
  const { setRecommendations } = useApp();
  const [recs, setRecs] = useState([]);
  const [label, setLabel] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await getRecommendations(cv_id);
        setRecs(res.recommendations || []);
        setLabel(res.label || '');
        setRecommendations(res.recommendations || []);
      } catch (err) {
        toast.error(err?.response?.data?.detail || 'Failed to load recommendations.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [cv_id]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <Star className="w-5 h-5 text-amber-400" />
              </div>
              <h1 className="text-2xl font-bold gradient-text-gold">
                Your Perfect 5 Matches
              </h1>
            </div>
            <p className="text-sm text-muted ml-14">
              Jobs with 80+ match score — curated just for you
            </p>
            {label && (
              <span className="ml-14 inline-block mt-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-medium">
                {label}
              </span>
            )}
          </div>

          {loading ? (
            <div className="flex flex-col gap-6">
              {[...Array(3)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : recs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-64 text-center"
            >
              <p className="text-5xl mb-4">⭐</p>
              <h2 className="text-xl font-bold text-white mb-2">No perfect matches yet</h2>
              <p className="text-sm text-muted mb-6 max-w-sm">
                Your analysis may still be running. Check back in a moment, or view all jobs on the Dashboard.
              </p>
              <Link
                href={`/dashboard/${cv_id}`}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-medium text-sm transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-6">
              {recs.map((rec, i) => (
                <PerfectMatchCard key={rec.rank} rec={rec} index={i} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
