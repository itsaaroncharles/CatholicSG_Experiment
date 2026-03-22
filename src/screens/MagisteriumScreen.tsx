import React, { useState, useRef, useEffect } from 'react';
import {
  getMagisteriumResponse,
  topicBrowse,
  suggestedQuestions,
  initialMessage,
} from '../data/magisteriumData';
import { MagisteriumMessage } from '../types';

const NAVY = '#1B3A6B';
const PURPLE = '#5B21B6';

export default function MagisteriumScreen() {
  const [messages, setMessages] = useState<MagisteriumMessage[]>([initialMessage]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedCitation, setExpandedCitation] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: MagisteriumMessage = { role: 'user', content: text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      const resp = getMagisteriumResponse(text);
      setMessages((prev) => [...prev, resp]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#FBF7EE' }}>
      {/* Header */}
      <div style={{ background: '#2A1A5E' }} className="px-5 pt-12 pb-5 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C8973A" strokeWidth="2">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" fill="#C8973A" fillOpacity="0.4"/>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" fill="#C8973A" fillOpacity="0.4"/>
          </svg>
          <h1 className="text-white text-xl font-bold">Magisterium AI</h1>
        </div>
        <p className="text-white/60 text-xs leading-relaxed">
          Grounded exclusively in official Catholic teaching · Every answer is cited
        </p>

        {/* Topic browse */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 -mx-1 px-1">
          {topicBrowse.map((t) => (
            <button
              key={t.id}
              onClick={() => sendMessage(`Tell me about ${t.label} in the Catholic faith.`)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border bg-white/10 text-white/80 border-white/20 hover:bg-white/20 transition-colors"
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, idx) => (
          <MessageBubble
            key={idx}
            msg={msg}
            expandedCitation={expandedCitation}
            setExpandedCitation={setExpandedCitation}
            onFollowUp={sendMessage}
          />
        ))}

        {loading && (
          <div className="flex items-start gap-2 fade-up">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                 style={{ background: PURPLE }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
            </div>
            <div className="max-w-[85%] bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="w-2 h-2 rounded-full bg-stone-300"
                        style={{ animation: `pulse 1.2s ease-in-out ${d}ms infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested questions (show when only initial message) */}
      {messages.length === 1 && !loading && (
        <div className="px-4 pb-2 -mt-2">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Common questions</p>
          <div className="space-y-1.5">
            {suggestedQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => sendMessage(q)}
                className="w-full text-left text-sm text-stone-700 bg-white border border-stone-200 rounded-xl px-4 py-2.5 hover:border-purple-300 hover:bg-purple-50/30 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 pb-20 pt-3 flex-shrink-0 border-t border-stone-200 bg-white">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
            placeholder="Ask about the Catholic faith…"
            className="flex-1 text-sm text-stone-700 placeholder-stone-400 bg-stone-100 rounded-xl px-4 py-3 resize-none outline-none leading-relaxed min-h-[44px] max-h-[100px]"
            rows={1}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0 disabled:opacity-40 transition-opacity"
            style={{ background: PURPLE }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <p className="text-center text-xs text-stone-400 mt-2">
          Not a substitute for a priest or spiritual director
        </p>
      </div>
      
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}

function MessageBubble({
  msg,
  expandedCitation,
  setExpandedCitation,
  onFollowUp,
}: {
  msg: MagisteriumMessage;
  expandedCitation: string | null;
  setExpandedCitation: (id: string | null) => void;
  onFollowUp: (q: string) => void;
}) {
  const PURPLE = '#5B21B6';
  const NAVY = '#1B3A6B';

  if (msg.role === 'user') {
    return (
      <div className="flex justify-end fade-up">
        <div className="max-w-[85%] text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed"
             style={{ background: NAVY }}>
          {msg.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2 fade-up">
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
           style={{ background: PURPLE }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
        </svg>
      </div>
      <div className="max-w-[90%] space-y-2">
        <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
          <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line">{msg.content}</p>
        </div>

        {/* Citations */}
        {msg.citations && msg.citations.length > 0 && (
          <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
            <p className="text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">Sources</p>
            <div className="space-y-1.5">
              {msg.citations.map((c, i) => {
                const citKey = `${msg.timestamp?.getTime()}-${i}`;
                const isExpanded = expandedCitation === citKey;
                return (
                  <button
                    key={i}
                    onClick={() => setExpandedCitation(isExpanded ? null : citKey)}
                    className="w-full text-left"
                  >
                    <div className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                      isExpanded ? 'bg-purple-50' : 'bg-stone-50 hover:bg-purple-50/50'
                    }`}>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded text-white"
                              style={{ background: PURPLE }}>{c.reference}</span>
                        <span className="text-xs text-stone-500 truncate max-w-[160px]">{c.source}</span>
                      </div>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5">
                        <polyline points={isExpanded ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                      </svg>
                    </div>
                    {isExpanded && (
                      <p className="mt-1 text-xs text-stone-600 font-serif italic px-3 py-2 bg-purple-50 rounded-lg leading-relaxed">
                        {c.excerpt}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Suggested follow-ups */}
        {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && (
          <div className="space-y-1.5">
            {msg.suggestedFollowUps.map((q, i) => (
              <button
                key={i}
                onClick={() => onFollowUp(q)}
                className="w-full text-left text-xs text-stone-600 bg-white border border-stone-200 rounded-xl px-3 py-2 hover:border-purple-300 hover:bg-purple-50/30 transition-colors shadow-sm"
              >
                ↪ {q}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
