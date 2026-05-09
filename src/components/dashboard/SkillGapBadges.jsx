'use client';

export function SkillBadge({ skill, type }) {
  const styles =
    type === 'matching'
      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
      : 'bg-red-500/10 border-red-500/25 text-red-300';

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles}`}>
      {skill}
    </span>
  );
}

export default function SkillGapBadges({ matching = [], missing = [] }) {
  return (
    <div className="flex flex-col gap-2.5">
      {matching.length > 0 && (
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-xs text-emerald-400 font-medium w-24 shrink-0">✅ You Have:</span>
          <div className="flex flex-wrap gap-1.5">
            {matching.map((s) => (
              <SkillBadge key={s} skill={s} type="matching" />
            ))}
          </div>
        </div>
      )}
      {missing.length > 0 && (
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-xs text-red-400 font-medium w-24 shrink-0">❌ You Need:</span>
          <div className="flex flex-wrap gap-1.5">
            {missing.map((s) => (
              <SkillBadge key={s} skill={s} type="missing" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
