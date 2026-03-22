import React, { useState } from 'react';
import { todayContent, prayerLibrary, formationPaths } from '../data/content';

const NAVY = '#1B3A6B';
const GOLD = '#B8891A';
const PURPLE = '#5B2D8E';

type PrayTab = 'all' | 'dailies' | 'novenas' | 'formation';

// ─── Illustrated card grid data ─────────────────────────────────────────────

interface ContentCard {
  id: string;
  title: string;
  sub: string;
  gradient: string;
  emoji: string;
  tab: PrayTab | 'all';
  badge?: string;
}

const CONTENT_CARDS: ContentCard[] = [
  {
    id: 'daily-gospel',
    title: 'Daily Gospel',
    sub: 'Daily Lectio Divina',
    gradient: 'linear-gradient(135deg, #1B3A6B 0%, #2D5AA8 100%)',
    emoji: '📖',
    tab: 'dailies',
    badge: 'NEW',
  },
  {
    id: 'rosary',
    title: 'Rosary',
    sub: 'With daily mysteries',
    gradient: 'linear-gradient(135deg, #0F4C75 0%, #1B6CA8 60%, #187498 100%)',
    emoji: '📿',
    tab: 'dailies',
  },
  {
    id: 'morning-prayer',
    title: 'Morning Prayer',
    sub: 'Lauds · 7 min',
    gradient: 'linear-gradient(135deg, #C05621 0%, #E8874A 100%)',
    emoji: '🌅',
    tab: 'dailies',
  },
  {
    id: 'divine-mercy',
    title: 'Divine Mercy',
    sub: 'Divine Mercy Chaplet',
    gradient: 'linear-gradient(135deg, #6B21A8 0%, #A855F7 100%)',
    emoji: '💜',
    tab: 'dailies',
  },
  {
    id: 'stations',
    title: 'Stations of the Cross',
    sub: 'Via Crucis · Lenten',
    gradient: 'linear-gradient(135deg, #7F1D1D 0%, #991B1B 100%)',
    emoji: '✝️',
    tab: 'novenas',
    badge: 'LENT',
  },
  {
    id: 'sorrows-novena',
    title: 'Our Lady of Sorrows',
    sub: 'Day 6 of 9 · In progress',
    gradient: 'linear-gradient(135deg, #5B2D8E 0%, #7C3AED 100%)',
    emoji: '🌹',
    tab: 'novenas',
  },
  {
    id: 'divine-mercy-novena',
    title: 'Divine Mercy Novena',
    sub: 'Begins Good Friday',
    gradient: 'linear-gradient(135deg, #BE185D 0%, #EC4899 100%)',
    emoji: '🕊️',
    tab: 'novenas',
  },
  {
    id: '54-day',
    title: '54 Day Novena',
    sub: 'A Rosary each day',
    gradient: 'linear-gradient(135deg, #065F46 0%, #059669 100%)',
    emoji: '🌺',
    tab: 'novenas',
  },
  {
    id: 'catechism',
    title: 'Catechism in a Year',
    sub: 'Know your faith',
    gradient: 'linear-gradient(135deg, #92400E 0%, #B8891A 100%)',
    emoji: '📚',
    tab: 'formation',
  },
  {
    id: 'bible-year',
    title: 'Bible in a Year',
    sub: 'From Genesis to Revelation',
    gradient: 'linear-gradient(135deg, #1E3A5F 0%, #2563EB 100%)',
    emoji: '✨',
    tab: 'formation',
  },
  {
    id: 'adoration',
    title: 'Eucharistic Adoration',
    sub: 'Silent time with Jesus',
    gradient: 'linear-gradient(135deg, #78350F 0%, #D97706 100%)',
    emoji: '🕯️',
    tab: 'dailies',
  },
  {
    id: 'evening-prayer',
    title: 'Evening Prayer',
    sub: 'Vespers · 5 min',
    gradient: 'linear-gradient(135deg, #1E1B4B 0%, #3730A3 100%)',
    emoji: '🌙',
    tab: 'dailies',
  },
];

const TABS: { id: PrayTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'dailies', label: 'Dailies' },
  { id: 'novenas', label: 'Novenas' },
  { id: 'formation', label: 'Formation' },
];

// ─── Card component ──────────────────────────────────────────────────────────

function ContentCardTile({ card }: { card: ContentCard }) {
  return (
    <button className="w-full text-left active:scale-[0.97] transition-transform">
      {/* Illustrated thumbnail */}
      <div
        className="w-full rounded-2xl flex flex-col justify-between p-3.5 relative overflow-hidden"
        style={{ background: card.gradient, aspectRatio: '1 / 1' }}
      >
        {/* Badge */}
        {card.badge && (
          <div className="self-start">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/25 text-white tracking-wider">
              {card.badge}
            </span>
          </div>
        )}
        {!card.badge && <div />}

        {/* Emoji art */}
        <div className="absolute bottom-3 right-3 text-4xl opacity-80 select-none">
          {card.emoji}
        </div>
      </div>
      {/* Text below card */}
      <div className="mt-2 px-0.5">
        <p className="font-bold text-stone-900 text-sm leading-tight">{card.title}</p>
        <p className="text-xs text-stone-500 mt-0.5">{card.sub}</p>
      </div>
    </button>
  );
}

// ─── Today's readings compact list ──────────────────────────────────────────

function ReadingsSection() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const labelColours: Record<string, { bg: string; text: string }> = {
    'First Reading':      { bg: '#EEF3FB', text: NAVY },
    'Responsorial Psalm': { bg: '#FDFAED', text: GOLD },
    'Second Reading':     { bg: '#EEF3FB', text: NAVY },
    'Gospel':             { bg: '#F5E6FF', text: PURPLE },
  };

  return (
    <div className="space-y-2.5 mt-1">
      <div className="rounded-2xl px-4 py-3 flex items-start gap-3" style={{ background: '#F5E6FF' }}>
        <span className="text-xl mt-0.5">📅</span>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: PURPLE }}>{todayContent.liturgicalDay}</p>
          <p className="text-xs text-stone-600 mt-0.5 font-serif italic leading-relaxed">{todayContent.feastDescription?.slice(0, 90)}…</p>
        </div>
      </div>
      {todayContent.readings.map((r, i) => {
        const lc = labelColours[r.label] ?? { bg: '#F0EDE6', text: '#555' };
        const isExp = expanded === i;
        return (
          <button
            key={i}
            onClick={() => setExpanded(isExp ? null : i)}
            className="w-full bg-white rounded-2xl px-4 py-3 text-left shadow-sm border border-stone-100 transition-all hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ background: lc.bg, color: lc.text }}>
                  {r.label}
                </span>
                <span className="text-xs font-semibold text-stone-700">{r.reference}</span>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5">
                <polyline points={isExp ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
              </svg>
            </div>
            {isExp && (
              <p className="mt-3 text-sm text-stone-700 font-serif leading-loose whitespace-pre-line border-t border-stone-100 pt-3">
                {r.text}
              </p>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────

export default function PrayScreen() {
  const [activeTab, setActiveTab] = useState<PrayTab>('all');

  const visibleCards = activeTab === 'all'
    ? CONTENT_CARDS
    : CONTENT_CARDS.filter((c) => c.tab === activeTab);

  return (
    <div className="min-h-screen" style={{ background: '#FAFAF9' }}>
      {/* ── Header ── */}
      <div className="px-5 pt-12 pb-3 bg-white border-b border-stone-100">
        <h1 className="text-2xl font-bold text-stone-900">Pray</h1>
        <p className="text-xs text-stone-500 mt-0.5">{todayContent.date} · {todayContent.liturgicalDay}</p>

        {/* Category pills — Hallow style */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-0.5 -mx-1 px-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === t.id
                  ? 'text-white shadow-sm'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
              style={activeTab === t.id ? { background: '#1a1a1a' } : {}}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-5 space-y-6 pb-28">
        {/* ── Today's Readings (always visible at top when tab = all) ── */}
        {activeTab === 'all' && (
          <section>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Today's Readings</p>
            <ReadingsSection />
          </section>
        )}

        {/* ── Content card grid ── */}
        <section>
          {activeTab === 'all' && (
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Browse</p>
          )}
          <div className="grid grid-cols-2 gap-4">
            {visibleCards.map((card) => (
              <ContentCardTile key={card.id} card={card} />
            ))}
          </div>
        </section>

        {/* ── In-progress novena (always shown at bottom of all/novenas) ── */}
        {(activeTab === 'all' || activeTab === 'novenas') && (
          <section>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Your Progress</p>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Lenten Novena</p>
                  <p className="font-bold text-stone-800 mt-0.5">Novena to Our Lady of Sorrows</p>
                  <p className="text-xs text-stone-500 mt-1">Day 6 of 9 · Began 17 March</p>
                </div>
                <div className="relative w-12 h-12 flex-shrink-0">
                  <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#E5E1D8" strokeWidth="3.5"/>
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke={PURPLE} strokeWidth="3.5"
                            strokeDasharray={`${(6/9)*100} 100`} strokeLinecap="round"/>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold" style={{ color: PURPLE }}>6/9</span>
                </div>
              </div>
              <button className="mt-3 w-full py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: PURPLE }}>
                Continue Day 6 →
              </button>
            </div>
          </section>
        )}

        {/* ── Formation paths list (formation tab) ── */}
        {activeTab === 'formation' && (
          <section className="space-y-3">
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">Your Learning Paths</p>
            {formationPaths.map((fp) => {
              const pct = fp.lessons > 0 ? Math.round((fp.progress / fp.lessons) * 100) : 0;
              return (
                <div key={fp.id} className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">{fp.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-stone-800 text-sm">{fp.title}</p>
                      <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${fp.tagColor}`}>{fp.tag}</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">{fp.description}</p>
                    <div className="mt-2">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-stone-400">{fp.progress}/{fp.lessons} lessons</span>
                        <span className="text-xs font-bold" style={{ color: NAVY }}>{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: NAVY }} />
                      </div>
                    </div>
                    <button className="mt-2 text-xs font-bold px-3 py-1.5 rounded-lg text-white" style={{ background: pct > 0 ? NAVY : '#2D6A4F' }}>
                      {pct > 0 ? 'Continue →' : 'Start →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}


