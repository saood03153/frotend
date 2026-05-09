'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import StatsSummaryBar from '@/components/dashboard/StatsSummaryBar';
import CategoryTabs from '@/components/dashboard/CategoryTabs';
import JobCard from '@/components/dashboard/JobCard';
import { getDashboard } from '@/lib/api';
import { useApp } from '@/context/AppContext';
import { CATEGORIES, CATEGORY_KEYS } from '@/utils/constants';

const PIE_COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6'];

function SkeletonCard() {
  return (
    <div className="rounded-xl bg-slate-900 border border-slate-800 p-6">
      <div className="flex gap-4 mb-4">
        <div className="w-14 h-14 rounded-full skeleton" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="h-4 w-2/3 rounded skeleton" />
          <div className="h-3 w-1/2 rounded skeleton" />
        </div>
      </div>
      <div className="h-3 w-full rounded skeleton mb-2" />
      <div className="h-3 w-4/5 rounded skeleton" />
    </div>
  );
}

export default function DashboardPage() {
  const { cv_id } = useParams();
  const { setDashboardData } = useApp();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Remote_Pakistan');

  useEffect(() => {
    async function load() {
      try {
        const res = await getDashboard(cv_id);
        setData(res);
        setDashboardData(res);
        // Auto-select the tab with most jobs
        const bestTab = CATEGORY_KEYS.reduce((best, key) =>
          (res.summary?.[key] || 0) > (res.summary?.[best] || 0) ? key : best
        );
        setActiveTab(bestTab);
      } catch (err) {
        toast.error(err?.response?.data?.detail || 'Failed to load dashboard.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [cv_id]);

  const pieData = data
    ? CATEGORY_KEYS.map((k) => ({ name: CATEGORIES[k].short, value: data.summary?.[k] || 0 }))
    : [];

  const barData = data
    ? CATEGORY_KEYS.flatMap((k) =>
        (data.jobs?.[k] || []).slice(0, 3).map((j) => ({
          name: j.title?.substring(0, 22) || 'Job',
          score: j.match_score,
        }))
      ).slice(0, 10)
    : [];

  const activeJobs = data?.jobs?.[activeTab] || [];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 overflow-y-auto">
          {/* Page header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">Job Dashboard</h1>
            <p className="text-sm text-muted mt-1">
              All job results analyzed by JobScout AI for your CV
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-5 gap-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-24 rounded-xl skeleton" />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="h-56 rounded-xl skeleton" />
                <div className="h-56 rounded-xl skeleton" />
              </div>
              {[...Array(3)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : !data ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <p className="text-xl font-semibold text-white mb-2">No data found</p>
              <p className="text-muted mb-6">
                The CV analysis may still be running.
              </p>
              <Link
                href="/upload"
                className="px-6 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-medium text-sm transition-all"
              >
                ← Upload a CV
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {/* Stats */}
              <StatsSummaryBar summary={data.summary} />

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pie */}
                <div className="rounded-xl bg-slate-900 border border-slate-800 p-6">
                  <h3 className="text-sm font-semibold text-white mb-4">Job Distribution</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {pieData.map((_, i) => (
                          <Cell key={i} fill={PIE_COLORS[i]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8 }}
                        labelStyle={{ color: '#F1F5F9' }}
                      />
                      <Legend
                        formatter={(v) => <span className="text-xs text-slate-400">{v}</span>}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Bar */}
                <div className="rounded-xl bg-slate-900 border border-slate-800 p-6">
                  <h3 className="text-sm font-semibold text-white mb-4">Top Match Scores</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={barData} layout="vertical">
                      <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 10 }} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={90}
                        tick={{ fill: '#94A3B8', fontSize: 10 }}
                      />
                      <Tooltip
                        contentStyle={{ background: '#1E293B', border: '1px solid #334155', borderRadius: 8 }}
                      />
                      <Bar dataKey="score" fill="#6366F1" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Tabs */}
              <CategoryTabs
                activeTab={activeTab}
                onChange={setActiveTab}
                summary={data.summary}
              />

              {/* Job List */}
              {activeJobs.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-4xl mb-3">🔍</p>
                  <p className="text-lg font-semibold text-white mb-1">No jobs in this category</p>
                  <p className="text-sm text-muted">Try switching to another category</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {activeJobs.map((job) => (
                    <JobCard key={job.job_id} job={job} />
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
