import React, { useState, useRef, useEffect } from 'react';
import { getSelahResponse, journalEntries } from '../data/selahData';
import { SelahResponse, JournalEntry } from '../types';

const NAVY = '#1B3A6B';
const CRIMSON = '#9B2335';

type Tab = 'reflect' | 'journal';
type Step = 'input' | 'loading' | 'response';

const promptSuggestions = [
  'I am struggling with grief after losing someone I love.',
  'I feel anxious and overwhelmed and cannot find peace.',
  'I am angry at someone who hurt me and cannot let it go.',
  'I feel lonely, like no one truly knows me.',
  'I want to share gratitude for a blessing in my life.',
];

export default function SelahScreen() {
  const [tab, setTab] = useState<Tab>('reflect');
  const [step, setStep] = useState<Step>('input');
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState<SelahResponse | null>(null);
  const [userInput, setUserInput] = useState('');
  const [shared, setShared] = useState(false);
  const [expandedCitations, setExpandedCitations] = useState<Record<number, boolean>>({});
  const responseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step === 'response' && responseRef.current) {
      responseRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [step]);

  const handleSubmit = () => {
    if (!inputText.trim()) return;
    setUserInput(inputText);
    setStep('loading');
    setTimeout(() => {
      const resp = getSelahResponse(inputText);
      setResponse(resp);
      setStep('response');
    }, 1800);
  };

  const handleNewReflection = () => {
    setStep('input');
    setInputText('');
    setResponse(null);
    setShared(false);
    setExpandedCitations({});
  };

  return (
    <div className="min-h-screen" style={{ background: '#FBF7EE' }}>
      {/* Header */}
      <div style={{ background: '#2D1A4D' }} className="px-5 pt-12 pb-5">
        <div className="flex items-center gap-2 mb-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#C8973A"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <h1 className="text-white text-xl font-bold tracking-tight">Selah</h1>
        </div>
        <p className="text-white/70 text-sm font-serif italic leading-relaxed">
          "He leads me beside still waters; he restores my soul."
        </p>
        <p className="text-white/50 text-xs mt-1">Psalm 23:2-3</p>

        {/* Tabs */}
        <div className="flex gap-2 mt-4">
          {(['reflect', 'journal'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); if (t === 'reflect' && step === 'response') {} }}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                tab === t ? 'bg-white text-purple-900' : 'bg-white/15 text-white/80 hover:bg-white/25'
              }`}
            >
              {t === 'reflect' ? 'Reflect' : 'My Journal'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'reflect' && (
        <div>
          {step === 'input' && (
            <div className="px-4 py-5 space-y-4 fade-up">
              <div className="card p-4">
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  What's on your heart today?
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Share what you are feeling, struggling with, or grateful for. Selah will find scripture and saint stories to accompany you."
                  className="w-full min-h-[120px] text-sm text-stone-700 placeholder-stone-400 bg-transparent resize-none outline-none leading-relaxed"
                />
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100">
                  <span className="text-xs text-stone-400">{inputText.length} characters</span>
                  <button
                    onClick={handleSubmit}
                    disabled={!inputText.trim()}
                    className="px-5 py-2 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: inputText.trim() ? CRIMSON : '#ccc' }}
                  >
                    Open my heart →
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2 px-0.5">
                  Or try one of these
                </p>
                <div className="space-y-2">
                  {promptSuggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setInputText(s)}
                      className="w-full text-left text-sm text-stone-600 font-serif italic bg-white border border-stone-200 rounded-xl px-4 py-3 hover:border-purple-300 hover:bg-purple-50/30 transition-colors"
                    >
                      "{s}"
                    </button>
                  ))}
                </div>
              </div>

              <div className="card p-4 flex items-start gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" className="flex-shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Selah is a spiritual companion, not a therapist or confessor. If you are in crisis, please contact your parish priest or a professional counsellor. For urgent mental health support, call the Samaritans of Singapore: <strong>1800-221-4444</strong>.
                </p>
              </div>
            </div>
          )}

          {step === 'loading' && (
            <div className="flex flex-col items-center justify-center py-20 gap-5 fade-up">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: '#F5E6FF' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5B2D8E" strokeWidth="1.5" className="spin">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-stone-700 font-semibold text-sm">Finding scripture and saints for you</p>
                <p className="text-stone-400 text-xs mt-1 font-serif italic">Searching across 73 books and the lives of the saints…</p>
              </div>
            </div>
          )}

          {step === 'response' && response && (
            <div ref={responseRef} className="px-4 py-5 space-y-4 fade-up">
              {/* User input recap */}
              <div className="rounded-2xl p-4" style={{ background: '#F0EDE6' }}>
                <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">You shared</p>
                <p className="text-sm text-stone-700 font-serif italic leading-relaxed">"{userInput}"</p>
              </div>

              {/* Scripture passages */}
              <div className="card overflow-hidden">
                <div className="px-4 py-3 border-b border-stone-100 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                  <p className="text-sm font-bold text-stone-800">Scripture</p>
                </div>
                {response.scriptures.map((s, i) => (
                  <div key={i} className={`px-4 py-3 ${i < response.scriptures.length - 1 ? 'border-b border-stone-100' : ''}`}>
                    <button
                      onClick={() => setExpandedCitations((prev) => ({ ...prev, [i]: !prev[i] }))}
                      className="w-full text-left"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">{s.reference}</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5">
                          <polyline points={expandedCitations[i] ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                        </svg>
                      </div>
                      {expandedCitations[i] && (
                        <p className="mt-2 text-sm text-stone-700 font-serif leading-relaxed whitespace-pre-line">{s.text}</p>
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {/* Saint story */}
              <div className="card overflow-hidden">
                <div className="px-4 py-3 border-b border-stone-100 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C49A00" strokeWidth="2.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <p className="text-sm font-bold text-stone-800">A saint who walked this road</p>
                </div>
                <div className="px-4 py-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                         style={{ background: NAVY }}>
                      {response.saintStory.name.charAt(response.saintStory.name.lastIndexOf(' ') + 1)}
                    </div>
                    <div>
                      <p className="font-bold text-stone-800 text-sm">{response.saintStory.name}</p>
                      <p className="text-xs text-stone-500">{response.saintStory.years} · Feast: {response.saintStory.feastDay}</p>
                      <p className="text-xs text-stone-500 italic mt-0.5">{response.saintStory.connection}</p>
                    </div>
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line font-serif">
                    {response.saintStory.story}
                  </p>
                </div>
              </div>

              {/* Reflection */}
              <div className="card overflow-hidden">
                <div className="px-4 py-3 border-b border-stone-100 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B2D8E" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  <p className="text-sm font-bold text-stone-800">Reflection</p>
                </div>
                <div className="px-4 py-4">
                  <p className="text-sm text-stone-700 leading-relaxed font-serif">{response.reflection}</p>
                </div>
              </div>

              {/* Prayer */}
              <div className="rounded-2xl p-5 overflow-hidden" style={{ background: '#2D1A4D' }}>
                <div className="flex items-center gap-2 mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#C8973A"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <p className="text-sm font-bold text-white">Closing Prayer</p>
                </div>
                <p className="text-sm text-white/85 leading-relaxed font-serif whitespace-pre-line">
                  {response.prayer}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShared(!shared)}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-2 ${
                    shared
                      ? 'bg-purple-100 border-purple-300 text-purple-800'
                      : 'bg-white border-stone-200 text-stone-600'
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                  {shared ? 'Shared anonymously' : 'Share anonymously'}
                </button>
                <button
                  className="flex-1 py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2"
                  style={{ background: NAVY }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                  Save to Journal
                </button>
              </div>
              <button
                onClick={handleNewReflection}
                className="w-full py-3 rounded-xl text-sm font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors"
              >
                New reflection
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'journal' && (
        <div className="px-4 py-5 space-y-3 fade-up">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider px-0.5">
            {journalEntries.length} saved reflections
          </p>
          {journalEntries.map((entry) => (
            <div key={entry.id} className="card p-4">
              <div className="flex items-start justify-between mb-2">
                <span className="text-xs font-semibold text-stone-500">{entry.date}</span>
                <span className="text-xs px-2 py-0.5 rounded-full capitalize font-medium"
                      style={{ background: '#FAF0CC', color: NAVY }}>{entry.theme}</span>
              </div>
              <p className="text-sm text-stone-600 font-serif italic leading-relaxed">
                "{entry.input}"
              </p>
              <button className="mt-2 text-xs font-semibold" style={{ color: NAVY }}>
                View full reflection →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
