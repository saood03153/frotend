'use client';

import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { getScoreRingColor, getScoreColor } from '@/utils/formatters';
import { CATEGORIES } from '@/utils/constants';
import SkillGapBadges from '@/components/dashboard/SkillGapBadges';
import InterviewQuestionsPanel from './InterviewQuestionsPanel';

function ScoreRing({ score }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;
  const color = getScoreRingColor(score);
  const textColor = getScoreColor(score);

  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg width="96" height="96" className="absolute -rotate-90">
        <circle cx="48" cy="48" r={radius} fill="none" stroke="#1E293B" strokeWidth="6" />
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          style={{ transition: 'stroke-dasharray 1s ease' }}
        />
      </svg>
      <div className="text-center z-10">
        <span className={`text-xl font-bold ${textColor}`}>{score}</span>
        <span className="block text-[9px] text-muted leading-none">/100</span>
      </div>
    </div>
  );
}

export default function PerfectMatchCard({ rec, index }) {
  const catInfo = CATEGORIES[rec.category] || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      className="rounded-2xl bg-slate-900 border border-slate-800 p-7 card-glow-emerald hover:border-emerald-500/30 transition-all duration-300"
    >
      {/* Rank + Score Row */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/25 flex items-center justify-center">
            <span className="text-sm font-bold text-indigo-300">#{rec.rank}</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white leading-snug">{rec.title}</h3>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className="text-sm text-slate-400">{rec.company}</span>
              {rec.location?.toLowerCase().includes('pakistan') && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs">
                  🇵🇰 Pakistan
                </span>
              )}
              <span
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{
                  background: `${catInfo.color}15`,
                  color: catInfo.color,
                  border: `1px solid ${catInfo.color}30`,
                }}
              >
                {catInfo.label}
              </span>
            </div>
          </div>
        </div>
        <ScoreRing score={rec.match_score} />
      </div>

      {/* Apply Button */}
      {rec.url && (
        <a
          href={rec.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold transition-all mb-6 shadow-lg shadow-indigo-500/25"
        >
          <ExternalLink className="w-4 h-4" />
          Apply Now
        </a>
      )}

      {/* Divider: Why You Match */}
      <div className="mb-4">
        <p className="text-xs text-muted uppercase tracking-widest font-semibold mb-2">
          ── Why You Match ──
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">{rec.reasoning}</p>
      </div>

      {/* Skill Analysis */}
      <div className="mb-6">
        <p className="text-xs text-muted uppercase tracking-widest font-semibold mb-3">
          ── Skill Analysis ──
        </p>
        <SkillGapBadges
          matching={rec.skill_gap?.matching_skills || []}
          missing={rec.skill_gap?.missing_skills || []}
        />
      </div>

      {/* Interview Prep */}
      {rec.interview_questions?.length > 0 && (
        <div>
          <p className="text-xs text-muted uppercase tracking-widest font-semibold mb-3">
            ── Interview Prep 🎯 ──
          </p>
          <InterviewQuestionsPanel questions={rec.interview_questions} />
        </div>
      )}
    </motion.div>
  );
}
