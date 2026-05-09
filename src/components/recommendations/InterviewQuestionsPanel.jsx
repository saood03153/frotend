'use client';

export default function InterviewQuestionsPanel({ questions }) {
  return (
    <div className="flex flex-col gap-3">
      {questions.map((q, i) => (
        <div
          key={i}
          className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-indigo-500/30 transition-colors"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-[10px] font-bold text-indigo-300">
              {i + 1}
            </span>
            <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider">
              {q.focus_area}
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{q.question}</p>
        </div>
      ))}
    </div>
  );
}
