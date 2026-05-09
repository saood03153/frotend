'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { Bot } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import ChatWindow from '@/components/chat/ChatWindow';
import ChatInput from '@/components/chat/ChatInput';
import { sendChat } from '@/lib/api';
import { useApp } from '@/context/AppContext';
import { SUGGESTED_QUESTIONS } from '@/utils/constants';
import { shortId } from '@/utils/formatters';

export default function ChatPage() {
  const { cv_id } = useParams();
  const { chatHistory, setChatHistory } = useApp();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hi! I'm your **JobScout AI** assistant. I have full access to your CV profile and all your job results. Ask me anything — which jobs to prioritize, what skills to learn, or how to improve your scores!",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState([]);

  async function handleSend(message) {
    const userMsg = { role: 'user', content: message, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const data = await sendChat(cv_id, message, history);
      const aiMsg = { role: 'assistant', content: data.reply, timestamp: new Date() };
      setMessages((prev) => [...prev, aiMsg]);

      const newHistory = [
        ...history,
        { role: 'user', content: message },
        { role: 'assistant', content: data.reply },
      ];
      setHistory(newHistory);
      setChatHistory(newHistory);
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to get a reply. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  function handleSuggestion(q) {
    if (!isLoading) handleSend(q);
  }

  const showSuggestions = messages.length <= 1;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 73px)' }}>
        <Sidebar />

        {/* Chat panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between glass">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">JobScout AI Assistant</h2>
                <p className="text-xs text-emerald-400">● Online — Aware of your CV &amp; jobs</p>
              </div>
            </div>
            <span className="text-xs text-muted font-mono">cv: {shortId(cv_id)}</span>
          </div>

          {/* Suggested Questions */}
          {showSuggestions && (
            <div className="px-4 pt-4 flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSuggestion(q)}
                  className="px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 hover:border-indigo-500/40 hover:bg-indigo-500/10 text-xs text-slate-300 hover:text-indigo-300 transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Messages */}
          <ChatWindow messages={messages} isLoading={isLoading} />

          {/* Input */}
          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
