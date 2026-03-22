import React, { useState, useRef, useEffect } from 'react';
import { parishes, resourceDirectory } from '../data/parishes';
import { events } from '../data/events';

const NAVY = '#1B3A6B';
const GOLD = '#B8891A';
const PURPLE = '#5B2D8E';

// ─── Chat types & intent engine ──────────────────────────────────────────────

type CardKind = 'parish' | 'event' | 'resource' | 'confession';

interface ResultCard {
  kind: CardKind;
  title: string;
  sub: string;
  detail?: string;
  meta?: string;
}

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  cards?: ResultCard[];
  chips?: string[];
}

const INTENTS = {
  mass:       /mass|sunday mass|saturday mass|weekday mass|church service|worship|liturgy/i,
  confession: /confession|reconciliation|reconcile|penance|bless me father|sin/i,
  events:     /event|retreat|recollection|triduum|holy week|easter|palm sunday|chrism|vigil/i,
  resources:  /grief|counsel|support|family|marriage prep|rcia|youth|help|caritas|mental|welfare|social/i,
  parish:     /parish|church|find.*church|where.*mass|jurong|buona vista|ang mo kio|clementi|bishan|novena|toa payoh|bukit timah/i,
};

function buildResponse(input: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = input.trim();

  if (INTENTS.mass.test(q)) {
    const cards: ResultCard[] = parishes.slice(0, 4).map((p) => {
      const sun = p.massTimes.filter(m => m.day === 'Sunday');
      return {
        kind: 'parish',
        title: p.name,
        sub: p.zone + ' Zone · ' + p.phone,
        detail: sun.length ? 'Sunday: ' + sun.map(m => m.time).join(', ') : p.massTimes[0]?.time,
        meta: p.address,
      };
    });
    return {
      text: 'Here are parishes with Mass times. Ask me to filter by zone or language.',
      cards,
      chips: ['English masses only', 'Mandarin masses', 'Confession times', "This week's events"],
    };
  }

  if (INTENTS.confession.test(q)) {
    const cards: ResultCard[] = parishes.slice(0, 4).map((p) => ({
      kind: 'confession' as CardKind,
      title: p.name,
      sub: p.zone + ' Zone',
      detail: p.confessionTimes.map(ct => `${ct.day}: ${ct.time}`).join(' · '),
      meta: p.phone,
    }));
    return {
      text: 'Confession is available at all parishes. During Lent many offer extended hours:',
      cards,
      chips: ['Extended Lenten confession', 'Other parishes', 'Mass times'],
    };
  }

  if (INTENTS.events.test(q)) {
    const cards: ResultCard[] = events.slice(0, 4).map((ev) => ({
      kind: 'event' as CardKind,
      title: ev.title,
      sub: ev.date + ' · ' + ev.time,
      detail: ev.parish,
      meta: ev.registrationRequired ? `${ev.spotsLeft ?? '?'} spots left` : 'Free entry',
    }));
    return {
      text: 'Here are upcoming events in the Singapore Catholic community:',
      cards,
      chips: ['Holy Week schedule', 'Marriage preparation', 'Retreats', 'Youth events'],
    };
  }

  if (INTENTS.resources.test(q)) {
    const cards: ResultCard[] = resourceDirectory.slice(0, 4).map((r) => ({
      kind: 'resource' as CardKind,
      title: r.name,
      sub: r.category + ' · ' + r.language,
      detail: r.description,
      meta: r.contact,
    }));
    return {
      text: 'The Catholic community offers a wide range of pastoral support services:',
      cards,
      chips: ['Grief support', 'Marriage help', 'Youth services', 'RCIA'],
    };
  }

  if (INTENTS.parish.test(q)) {
    const kw = q.toLowerCase();
    const match = parishes.find(p =>
      p.name.toLowerCase().includes(kw) || p.zone.toLowerCase().includes(kw) || p.address.toLowerCase().includes(kw)
    );
    if (match) {
      return {
        text: `I found ${match.name} for you:`,
        cards: [{
          kind: 'parish',
          title: match.name,
          sub: match.address,
          detail: 'Sunday: ' + match.massTimes.filter(m => m.day === 'Sunday').map(m => m.time).join(', '),
          meta: match.phone,
        }],
        chips: ['Confession times', 'Upcoming events'],
      };
    }
  }

  return {
    text: "I can help you find Mass times, confession schedules, events, and support services. What are you looking for?",
    chips: ['Mass times near me', 'Confession schedule', 'Upcoming events', 'Support services', 'RCIA — joining the Church'],
  };
}

const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'bot',
  text: "Hi! Ask me anything — Mass times, confession schedules, Holy Week events, support services, or any parish in Singapore.",
  chips: ['Mass times near me', 'Confession schedule', 'Holy Week events', 'Support services'],
};

// ─── Result card ─────────────────────────────────────────────────────────────

function ResultCardView({ card }: { card: ResultCard }) {
  const styles: Record<CardKind, { accent: string; bg: string; icon: string }> = {
    parish:     { accent: NAVY,      bg: '#EEF3FB', icon: '⛪' },
    confession: { accent: PURPLE,    bg: '#F5E6FF', icon: '🕊️' },
    event:      { accent: GOLD,      bg: '#FDFAED', icon: '📅' },
    resource:   { accent: '#10B981', bg: '#D1FAE5', icon: '🤝' },
  };
  const s = styles[card.kind];
  return (
    <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
      <div className="flex items-center gap-2 px-3 py-2.5" style={{ background: s.bg }}>
        <span className="text-base">{s.icon}</span>
        <p className="font-bold text-sm text-stone-800 flex-1 leading-tight">{card.title}</p>
      </div>
      <div className="px-3 py-2.5 space-y-0.5">
        <p className="text-xs text-stone-500">{card.sub}</p>
        {card.detail && <p className="text-xs font-semibold text-stone-700">{card.detail}</p>}
        {card.meta && <p className="text-xs" style={{ color: s.accent }}>{card.meta}</p>}
      </div>
    </div>
  );
}

// ─── AI Chat overlay ──────────────────────────────────────────────────────────

function ChatOverlay({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  function send(text: string) {
    if (!text.trim() || loading) return;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', text: text.trim() }]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      const resp = buildResponse(text);
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'bot', ...resp }]);
      setLoading(false);
    }, 900);
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col max-w-[480px] mx-auto left-0 right-0" style={{ background: '#F7F4EF' }}>
      {/* Chat header */}
      <div style={{ background: NAVY }} className="px-5 pt-12 pb-4 flex-shrink-0 flex items-center gap-3">
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors flex-shrink-0"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div>
          <h1 className="text-white text-base font-bold leading-tight">Search CatholicSG</h1>
          <p className="text-white/55 text-xs">Ask about Mass, confession, events, support</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{ paddingBottom: '7rem' }}>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            {msg.role === 'bot' && (
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm"
                   style={{ background: NAVY }}>
                <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                  <rect x="12" y="2" width="4" height="24" rx="2" fill="white" fillOpacity="0.9"/>
                  <rect x="4" y="10" width="20" height="4" rx="2" fill="white" fillOpacity="0.9"/>
                </svg>
              </div>
            )}
            <div className={`flex flex-col gap-2 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className="px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm"
                style={msg.role === 'user'
                  ? { background: NAVY, color: 'white', borderBottomRightRadius: 4 }
                  : { background: 'white', color: '#1C1917', borderBottomLeftRadius: 4 }}
              >
                {msg.text}
              </div>
              {msg.cards && msg.cards.length > 0 && (
                <div className="w-full space-y-2">
                  {msg.cards.map((card, i) => <ResultCardView key={i} card={card} />)}
                </div>
              )}
              {msg.chips && msg.chips.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {msg.chips.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => send(chip)}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition-transform"
                      style={{ background: '#EEF3FB', color: NAVY, border: `1px solid ${NAVY}30` }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-2.5">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm" style={{ background: NAVY }}>
              <svg width="14" height="14" viewBox="0 0 28 28" fill="none">
                <rect x="12" y="2" width="4" height="24" rx="2" fill="white" fillOpacity="0.9"/>
                <rect x="4" y="10" width="20" height="4" rx="2" fill="white" fillOpacity="0.9"/>
              </svg>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white shadow-sm flex items-center gap-1.5" style={{ borderBottomLeftRadius: 4 }}>
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-stone-400"
                      style={{ animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-3 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
            rows={1}
            placeholder="Ask anything…"
            className="flex-1 resize-none rounded-2xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-sm text-stone-800 outline-none placeholder-stone-400 leading-relaxed max-h-28 overflow-y-auto"
            style={{ minHeight: 44 }}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 active:scale-95 disabled:opacity-40 transition-all"
            style={{ background: NAVY }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <div className="h-16" />
      </div>
    </div>
  );
}

// ─── Browse UI ────────────────────────────────────────────────────────────────

type Category = 'mass' | 'confession' | 'resources' | 'events' | 'volunteers';

const CATEGORIES: { id: Category; label: string; icon: string }[] = [
  { id: 'mass',       label: 'Mass Times', icon: '⛪' },
  { id: 'confession', label: 'Confession', icon: '🕊️' },
  { id: 'resources',  label: 'Support',    icon: '🤝' },
  { id: 'events',     label: 'Events',     icon: '📅' },
  { id: 'volunteers', label: 'Volunteer',  icon: '💛' },
];

const LANGUAGE_FILTERS = ['All', 'English', 'Mandarin', 'Tamil', 'Tagalog'];
const DAY_FILTERS = ['All', 'Sunday', 'Saturday', 'Weekday'];

export default function FindScreen() {
  const [chatOpen, setChatOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>('mass');
  const [langFilter, setLangFilter] = useState('All');
  const [dayFilter, setDayFilter] = useState('All');
  const [expandedParish, setExpandedParish] = useState<string | null>(null);

  const filteredParishes = parishes.filter((p) => {
    const matchLang = langFilter === 'All' || p.massTimes.some(mt => mt.language === langFilter);
    const matchDay  = dayFilter === 'All'  || p.massTimes.some(mt => mt.day === dayFilter);
    return matchLang && matchDay;
  });

  return (
    <>
      {chatOpen && <ChatOverlay onClose={() => setChatOpen(false)} />}

      <div className="min-h-screen" style={{ background: '#FBF7EE' }}>
        {/* Header */}
        <div style={{ background: NAVY }} className="px-5 pt-12 pb-4">
          <h1 className="text-white text-xl font-bold mb-3">Find</h1>
          {/* Search bar — tap to open chat */}
          <button
            onClick={() => setChatOpen(true)}
            className="w-full flex items-center gap-2 bg-white/15 rounded-xl px-3 py-2.5 text-left"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" opacity="0.7">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <span className="text-white/50 text-sm flex-1">Prayers, Mass times, Events, Bible and more…</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white/80 tracking-wider">AI</span>
          </button>
        </div>

        {/* Category tabs */}
        <div className="bg-white border-b border-stone-200 px-4 py-2 flex gap-2 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeCategory === cat.id ? 'text-white' : 'bg-stone-100 text-stone-600'
              }`}
              style={activeCategory === cat.id ? { background: NAVY } : {}}
            >
              <span>{cat.icon}</span>{cat.label}
            </button>
          ))}
        </div>

        <div className="px-4 py-4 space-y-3 pb-28">

          {/* ── MASS TIMES ── */}
          {activeCategory === 'mass' && (
            <>
              <div className="flex gap-2 overflow-x-auto pb-1">
                <div className="flex gap-1.5 flex-shrink-0">
                  <span className="text-xs font-semibold text-stone-500 self-center">Day:</span>
                  {DAY_FILTERS.map(d => (
                    <button key={d} onClick={() => setDayFilter(d)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ${dayFilter === d ? 'text-white' : 'bg-stone-100 text-stone-600'}`}
                      style={dayFilter === d ? { background: NAVY } : {}}>{d}</button>
                  ))}
                </div>
                <div className="flex gap-1.5 flex-shrink-0">
                  <span className="text-xs font-semibold text-stone-500 self-center">Lang:</span>
                  {LANGUAGE_FILTERS.map(l => (
                    <button key={l} onClick={() => setLangFilter(l)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ${langFilter === l ? 'text-white' : 'bg-stone-100 text-stone-600'}`}
                      style={langFilter === l ? { background: GOLD } : {}}>{l}</button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-stone-400">{filteredParishes.length} parishes</p>
              {filteredParishes.map((p) => {
                const isExp = expandedParish === p.id;
                const display = p.massTimes.filter(mt =>
                  (dayFilter === 'All' || mt.day === dayFilter) && (langFilter === 'All' || mt.language === langFilter)
                );
                return (
                  <div key={p.id} className="card overflow-hidden">
                    <button onClick={() => setExpandedParish(isExp ? null : p.id)}
                      className="w-full flex items-start justify-between px-4 py-3 text-left">
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-stone-800 text-sm">{p.name}</p>
                        <p className="text-xs text-stone-500 mt-0.5 truncate">{p.address}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-medium">{p.zone}</span>
                          {display.length > 0 && (
                            <span className="text-xs text-stone-500">Next: <strong className="text-stone-700">{display[0].time}</strong> ({display[0].language})</span>
                          )}
                        </div>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" className="ml-2 flex-shrink-0 mt-1">
                        <polyline points={isExp ? '18 15 12 9 6 15' : '6 9 12 15 18 9'}/>
                      </svg>
                    </button>
                    {isExp && (
                      <div className="px-4 pb-4 border-t border-stone-100">
                        <div className="mt-3 grid grid-cols-2 gap-x-4">
                          <div>
                            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5">Mass Times</p>
                            {(display.length > 0 ? display : p.massTimes).map((mt, i) => (
                              <div key={i} className="flex items-center justify-between py-1 border-b border-stone-50">
                                <span className="text-xs text-stone-600">{mt.day} · {mt.language}</span>
                                <span className="text-xs font-semibold text-stone-800">{mt.time}</span>
                              </div>
                            ))}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5">Confession</p>
                            {p.confessionTimes.map((ct, i) => (
                              <div key={i} className="flex flex-col py-1 border-b border-stone-50">
                                <span className="text-xs font-semibold text-stone-700">{ct.day}</span>
                                <span className="text-xs text-stone-500">{ct.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <a href={`tel:${p.phone}`} className="mt-3 flex items-center gap-1.5 text-xs font-semibold hover:opacity-80" style={{ color: NAVY }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                          {p.phone}
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}

          {/* ── CONFESSION ── */}
          {activeCategory === 'confession' && (
            <div className="space-y-3">
              <div className="rounded-2xl p-4" style={{ background: '#FAF0CC', borderLeft: `4px solid ${GOLD}` }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: GOLD }}>Pastoral reminder</p>
                <p className="text-sm text-stone-700 font-serif leading-relaxed">
                  The Sacrament of Reconciliation is available at all 33 parishes. During Lent, many offer extended times.
                </p>
              </div>
              {parishes.map((p) => (
                <div key={p.id} className="card px-4 py-3">
                  <p className="font-bold text-stone-800 text-sm">{p.name}</p>
                  <p className="text-xs text-stone-500 mt-0.5 mb-2">{p.zone}</p>
                  {p.confessionTimes.map((ct, i) => (
                    <div key={i} className="flex items-center gap-2 py-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      <span className="text-xs font-semibold text-stone-700">{ct.day}</span>
                      <span className="text-xs text-stone-500">{ct.time}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {/* ── RESOURCES ── */}
          {activeCategory === 'resources' && (
            <div className="space-y-3">
              <p className="text-xs text-stone-400">{resourceDirectory.length} services available</p>
              {resourceDirectory.map((r) => (
                <div key={r.id} className="card px-4 py-4">
                  <div className="flex items-start justify-between mb-1.5">
                    <p className="font-bold text-stone-800 text-sm flex-1 pr-2">{r.name}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium flex-shrink-0">{r.category}</span>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">{r.description}</p>
                  <a href={`tel:${r.contact}`} className="mt-2 text-xs font-semibold flex items-center gap-1 hover:opacity-80" style={{ color: NAVY }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    {r.contact}
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* ── EVENTS ── */}
          {activeCategory === 'events' && (
            <div className="space-y-3">
              {events.map((ev) => (
                <div key={ev.id} className="card overflow-hidden">
                  <div className="flex items-stretch">
                    <div className="flex-shrink-0 w-16 flex flex-col items-center justify-center py-3 px-2" style={{ background: '#EEF3FB' }}>
                      <span className="text-xs font-bold uppercase text-stone-500">{ev.date.split(' ')[1]}</span>
                      <span className="text-2xl font-bold leading-none" style={{ color: NAVY }}>{ev.date.split(' ')[0]}</span>
                      <span className="text-xs font-bold uppercase text-stone-500">{ev.date.split(' ')[2]}</span>
                    </div>
                    <div className="flex-1 px-4 py-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-bold text-stone-800 text-sm">{ev.title}</p>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-medium flex-shrink-0">{ev.category}</span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">{ev.parish} · {ev.time}</p>
                      <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{ev.description}</p>
                      {ev.registrationRequired && (
                        <div className="flex items-center justify-between mt-2">
                          {ev.spotsLeft != null && <span className="text-xs text-orange-600 font-medium">{ev.spotsLeft} spots remaining</span>}
                          <button className="text-xs font-bold px-3 py-1.5 rounded-lg text-white ml-auto" style={{ background: NAVY }}>Register →</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── VOLUNTEERS ── */}
          {activeCategory === 'volunteers' && (
            <div className="space-y-4">
              <div className="card p-5 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: '#FAF0CC' }}>
                  <span className="text-2xl">💛</span>
                </div>
                <h3 className="font-bold text-stone-800 mb-1">Volunteer at Your Parish</h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">Serve the community through liturgical ministries, outreach, administration, and more.</p>
                <button className="w-full py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: NAVY }}>Browse volunteer roles →</button>
              </div>
              {[
                { role: 'Lector', parish: 'Church of St. Ignatius', commitment: 'Twice monthly', icon: '📖' },
                { role: 'Eucharistic Minister', parish: 'Blessed Sacrament Church', commitment: 'Weekly', icon: '✨' },
                { role: 'Choir Member', parish: 'Cathedral of the Good Shepherd', commitment: 'Weekly rehearsal', icon: '🎵' },
                { role: 'RCIA Sponsor', parish: 'Church of the Risen Christ', commitment: 'Weekly (Lent season)', icon: '🌱' },
                { role: 'Caritas Volunteer', parish: 'Diocesan', commitment: 'Monthly outreach day', icon: '🤝' },
              ].map((v, i) => (
                <div key={i} className="card px-4 py-3 flex items-center gap-3">
                  <span className="text-2xl flex-shrink-0">{v.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-stone-800 text-sm">{v.role}</p>
                    <p className="text-xs text-stone-500">{v.parish}</p>
                    <p className="text-xs text-stone-400 mt-0.5">{v.commitment}</p>
                  </div>
                  <button className="flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg border border-stone-300 text-stone-700">Apply</button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>

  );
}
