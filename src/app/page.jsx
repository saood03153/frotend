'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Search,
  BarChart2,
  MapPin,
  Star,
  MessageSquare,
  Bot,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Search,
    title: 'Autonomous Search',
    desc: 'AI generates its own job queries and searches the web in real-time using Tavily AI',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10 border-indigo-500/20',
  },
  {
    icon: BarChart2,
    title: 'Smart Scoring',
    desc: 'Every job gets a 0–100 match score with full reasoning and skill gap analysis',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: MapPin,
    title: 'Pakistan First',
    desc: 'Prioritizes Pakistani jobs and remote roles from Pakistani companies before international results',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
  },
  {
    icon: Star,
    title: 'Perfect 5',
    desc: 'Filters only 80+ score jobs as your ideal matches with AI-generated interview prep',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
  },
  {
    icon: MessageSquare,
    title: 'Interview Simulator',
    desc: '3 hyper-specific interview questions per top job, targeting your exact skill gaps',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10 border-pink-500/20',
  },
  {
    icon: Bot,
    title: 'AI Chat',
    desc: 'Ask your AI assistant anything about your results: why you scored low, what to learn next',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
  },
];

const steps = [
  { n: '01', title: 'Upload CV', desc: 'Drop your PDF or Word document — takes 5 seconds' },
  { n: '02', title: 'AI Reads Your Profile', desc: 'LLM extracts your skills, experience, and location' },
  { n: '03', title: 'Agent Searches Jobs', desc: 'Autonomous search across real job boards using Tavily AI' },
  { n: '04', title: 'Every Job Scored', desc: '0–100 match scores with skill gap analysis for each result' },
  { n: '05', title: 'Your Perfect 5 + Prep', desc: 'Top matches with AI interview questions tailored to your gaps' },
];

export default function LandingPage() {
  function scrollToFeatures() {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Job<span className="text-indigo-400">Scout</span> AI
            </span>
          </div>
          <Link
            href="/upload"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-400/30"
          >
            Get Started <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-indigo-500/5 blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 flex flex-col items-center gap-6 max-w-4xl mx-auto"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-sm font-medium">
            🏆 SMIT Agentic AI Hackathon
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none">
            <span className="gradient-text">Your AI Career</span>
            <br />
            <span className="text-white">Assistant That</span>
            <br />
            <span className="bg-gradient-to-r from-pink-400 to-indigo-400 bg-clip-text text-transparent">
              Thinks For You
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            Upload your CV once. Our autonomous AI agent searches real jobs, scores every match,
            identifies your skill gaps, and prepares you for interviews.{' '}
            <span className="text-emerald-400 font-medium">Pakistan-first. Always.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 flex-wrap justify-center mt-2">
            <Link
              href="/upload"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-base transition-all shadow-2xl shadow-indigo-500/30 hover:shadow-indigo-400/40 hover:scale-[1.02]"
            >
              Upload My CV <ArrowRight className="w-5 h-5" />
            </Link>
            <button
              onClick={scrollToFeatures}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 font-semibold text-base transition-all"
            >
              See How It Works <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Stats Row */}
          <div className="flex items-center gap-8 mt-6 flex-wrap justify-center">
            {[
              { n: '5-Node', l: 'AI Pipeline' },
              { n: '0–100', l: 'Match Scores' },
              { n: '4', l: 'Job Categories' },
              { n: '🇵🇰', l: 'Pakistan First' },
            ].map(({ n, l }) => (
              <div key={l} className="text-center">
                <p className="text-2xl font-bold text-white">{n}</p>
                <p className="text-xs text-muted mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-5 h-5 text-slate-600" />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-indigo-400 font-semibold uppercase tracking-widest mb-3">
              Powered by Autonomous AI
            </p>
            <h2 className="text-4xl font-bold text-white tracking-tight">
              Everything You Need to{' '}
              <span className="gradient-text">Land Your Dream Job</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Six AI-powered capabilities working together to give you the ultimate job search advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color, bg }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="rounded-2xl bg-slate-900 border border-slate-800 p-6 hover:border-slate-700 transition-all group hover:-translate-y-1 duration-300"
              >
                <div className={`w-12 h-12 rounded-xl border ${bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6 bg-slate-900/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-purple-400 font-semibold uppercase tracking-widest mb-3">
              Simple 5-Step Process
            </p>
            <h2 className="text-4xl font-bold text-white tracking-tight">
              How <span className="gradient-text">JobScout AI</span> Works
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {steps.map(({ n, title, desc }, i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-start gap-5 p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/25 transition-all"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/25 flex items-center justify-center">
                  <span className="text-sm font-bold text-indigo-300">{n}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{title}</h3>
                  <p className="text-sm text-slate-400">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/upload"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-base transition-all shadow-2xl shadow-indigo-500/30"
            >
              Start For Free — Upload Your CV <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-slate-800 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="font-semibold text-white">
            Job<span className="text-indigo-400">Scout</span> AI
          </span>
        </div>
        <p className="text-sm text-muted">
          Built for SMIT Agentic AI Hackathon | JobScout AI
        </p>
      </footer>
    </div>
  );
}
