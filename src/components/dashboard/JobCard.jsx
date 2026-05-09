'use client';

import { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import SkillGapBadges from './SkillGapBadges';
import { getScoreColor, getScoreBg } from '@/utils/formatters';
import { CATEGORIES } from '@/utils/constants';

export default function JobCard({ job }) {
  const [showQuestions, setShowQuestions] = useState(false);

  const scoreColor = getScoreColor(job.match_score);
  const scoreBg = getScoreBg(job.match_score);
  const catInfo = CATEGORIES[job.category] || {};

  return (
    <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 hover:border-slate-700 transition-all duration-200 group">
      {/* Top row */}
      <div className="flex items-start gap-4 mb-4">
        {/* Score badge */}
        <div
          className={`shrink-0 w-14 h-14 rounded-full border-2 ${scoreBg} flex flex-col items-center justify-center`}
        >
          <span className={`text-lg font-bold leading-none ${scoreColor}`}>
            {job.match_score}
          </span>
          <span className="text-[9px] text-muted leading-none mt-0.5">score</span>
        </div>

        {/* Title + meta */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <h3 className="text-base font-semibold text-white leading-snug">{job.title}</h3>
            <span
              className="shrink-0 px-2.5 py-1 rounded-full text-xs font-medium"
              style={{
                background: `${catInfo.color}15`,
                color: catInfo.color,
                border: `1px solid ${catInfo.color}30`,
              }}
            >
              {catInfo.label}
            </span>
          </div>

          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-1.5">
            <span className="text-sm text-slate-400 font-medium">{job.company}</span>
            {job.is_pakistan_based && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
                🇵🇰 Pakistan
              </span>
            )}
            <span className="text-xs text-muted">{job.location}</span>
            {job.url && (
              <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Apply
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Reasoning */}
      {job.reasoning && (
        <p className="text-sm text-slate-400 leading-relaxed mb-4 border-l-2 border-slate-700 pl-3">
          {job.reasoning}
        </p>
      )}

      {/* Skill Gap */}
      <div className="mb-4">
        <SkillGapBadges
          matching={job.skill_gap?.matching_skills || []}
          missing={job.skill_gap?.missing_skills || []}
        />
      </div>

      {/* Interview Questions Toggle */}
      {job.is_perfect_match && job.interview_questions?.length > 0 && (
        <div>
          <button
            onClick={() => setShowQuestions((v) => !v)}
            className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            {showQuestions ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
            {showQuestions ? 'Hide' : 'View'} Interview Questions
          </button>

          {showQuestions && (
            <div className="mt-4 flex flex-col gap-3">
              {job.interview_questions.map((q, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-slate-800/50 border border-slate-700/50"
                >
                  <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider">
                    {q.focus_area}
                  </span>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{q.question}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
