'use client';

import { formatTimestamp } from '@/utils/formatters';

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] flex flex-col items-end gap-1">
          <div className="px-4 py-3 rounded-2xl rounded-br-sm bg-indigo-600 text-white text-sm leading-relaxed shadow-lg shadow-indigo-500/20">
            {message.content}
          </div>
          {message.timestamp && (
            <span className="text-[10px] text-muted">{formatTimestamp(message.timestamp)}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2">
      <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
        <span className="text-sm">🤖</span>
      </div>
      <div className="max-w-[75%] flex flex-col gap-1">
        <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-slate-800 border border-slate-700 text-sm text-slate-200 leading-relaxed">
          {/* Render simple bold markdown */}
          {message.content.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={i} className="text-white font-semibold">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return <span key={i}>{part}</span>;
          })}
        </div>
        {message.timestamp && (
          <span className="text-[10px] text-muted ml-1">{formatTimestamp(message.timestamp)}</span>
        )}
      </div>
    </div>
  );
}
