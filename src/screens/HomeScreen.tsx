import React from 'react';
import { useNavigate } from 'react-router-dom';
import { currentUser } from '../data/mockUser';
import { todayContent } from '../data/content';
import { events, communityReflections } from '../data/events';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

const NAVY = '#1B3A6B';
const GOLD = '#B8891A';
const PURPLE = '#5B2D8E';

// Morning routine items (Hallow-style list)
const ROUTINES = [
  { label: 'Rosary', sub: 'With daily mysteries', icon: '📿', tag: 'DAILIES', gradient: 'linear-gradient(135deg,#0F4C75,#187498)' },
  { label: 'Daily Gospel', sub: 'Daily Lectio Divina', icon: '📖', tag: 'DAILIES', gradient: 'linear-gradient(135deg,#1B3A6B,#2D5AA8)' },
  { label: "Morning Prayer", sub: 'Lauds · 7 min', icon: '🌅', tag: 'MINUTES', gradient: 'linear-gradient(135deg,#C05621,#E8874A)' },
];

export default function HomeScreen() {
  const navigate = useNavigate();
  const gospel = todayContent.readings.find((r) => r.label === 'Gospel')!;

  return (
    <div className="min-h-screen" style={{ background: '#FAFAF9' }}>
      {/* ── Header — clean white, Hallow-style ── */}
      <div className="bg-white px-5 pt-12 pb-4 border-b border-stone-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-stone-500 text-sm">{getGreeting()}, {currentUser.firstName}</p>
            <h1 className="text-xl font-bold text-stone-900 mt-0.5">{todayContent.date}</h1>
          </div>
          <button className="relative w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: GOLD }} />
          </button>
        </div>

        {/* Liturgical season pill */}
        <div className="flex items-center gap-2 mt-3">
          <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-semibold text-white"
                style={{ background: PURPLE }}>
            <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
            {todayContent.liturgicalDay} · Year C
          </span>
          <span className="text-xs text-stone-400">{todayContent.feastDay}</span>
        </div>
      </div>

      <div className="px-4 py-5 space-y-6 pb-28">

        {/* ── "Up Next" hero card — like Hallow ── */}
        <section>
          <div
            className="w-full rounded-3xl overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, #3D1A6E 0%, #5B2D8E 60%, #7C3AED 100%)', minHeight: 200 }}
          >
            {/* Texture overlay */}
            <div className="absolute inset-0 opacity-10"
                 style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            <div className="relative p-5 flex flex-col justify-between h-full" style={{ minHeight: 200 }}>
              <div>
                <span className="text-xs font-bold text-white/60 uppercase tracking-widest">Up Next</span>
                <h2 className="text-white text-xl font-bold mt-1 leading-snug">{gospel.reference}</h2>
                <p className="text-white/70 text-sm mt-1">Gospel · Fifth Sunday of Lent</p>
              </div>

              <div className="flex items-end justify-between mt-6">
                <button
                  onClick={() => navigate('/pray')}
                  className="flex items-center gap-2 bg-white/15 hover:bg-white/25 transition-colors rounded-2xl px-4 py-2.5 active:scale-95"
                >
                  <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 16 16" fill={PURPLE}>
                      <polygon points="4,2 14,8 4,14" />
                    </svg>
                  </div>
                  <span className="text-white font-semibold text-sm">Read Gospel</span>
                </button>

                <div className="flex gap-2">
                  <button onClick={() => navigate('/selah')}
                          className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Morning Routines (Hallow-style list) ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-stone-900">Morning Routines</h2>
          </div>
          <div className="space-y-2.5">
            {ROUTINES.map((r, i) => (
              <button
                key={i}
                onClick={() => navigate('/pray')}
                className="w-full flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm border border-stone-100 hover:shadow-md transition-shadow active:scale-[0.98]"
              >
                {/* Color thumbnail */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                     style={{ background: r.gradient }}>
                  {r.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-stone-900 text-sm">{r.label}</p>
                  <p className="text-xs text-stone-500">{r.sub}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 tracking-wider">{r.tag}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 8 16 12 12 16"/><line x1="8" y1="12" x2="16" y2="12"/>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ── Reflection seed ── */}
        <section>
          <div className="rounded-2xl px-4 py-4" style={{ background: '#FAF0CC' }}>
            <p className="text-xs font-bold uppercase tracking-wider mb-1.5" style={{ color: GOLD }}>Today's Reflection</p>
            <p className="text-sm text-stone-700 font-serif italic leading-relaxed">
              "{todayContent.feastDescription}"
            </p>
            <button
              onClick={() => navigate('/selah')}
              className="mt-3 text-xs font-bold flex items-center gap-1"
              style={{ color: GOLD }}
            >
              Reflect with Selah →
            </button>
          </div>
        </section>

        {/* ── Upcoming events ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-stone-900">Upcoming</h2>
            <button onClick={() => navigate('/find')} className="text-xs font-semibold" style={{ color: NAVY }}>
              See all
            </button>
          </div>
          <div className="space-y-2">
            {events.slice(0, 3).map((ev) => (
              <div key={ev.id} className="bg-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm border border-stone-100">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl flex flex-col items-center justify-center text-center"
                     style={{ background: '#EEF3FB' }}>
                  <span className="text-[10px] font-bold uppercase leading-none mb-0.5" style={{ color: NAVY }}>
                    {ev.date.split(' ')[1]}
                  </span>
                  <span className="text-base font-bold leading-none" style={{ color: NAVY }}>
                    {ev.date.split(' ')[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-stone-800 leading-tight truncate">{ev.title}</p>
                  <p className="text-xs text-stone-500 mt-0.5 truncate">{ev.parish}</p>
                </div>
                {ev.registrationRequired && (
                  <span className="flex-shrink-0 text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: '#EEF3FB', color: NAVY }}>
                    Register
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Community reflections ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-stone-900">Community</h2>
            <span className="text-xs text-stone-400">Anonymous · Selah</span>
          </div>
          <div className="flex gap-3 overflow-x-auto -mx-4 px-4 pb-2 snap-x">
            {communityReflections.map((ref) => (
              <div key={ref.id}
                   className="flex-shrink-0 w-60 snap-start bg-white rounded-2xl p-4 shadow-sm border border-stone-100 flex flex-col gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full w-fit font-semibold"
                      style={{ background: '#FAF0CC', color: GOLD }}>
                  {ref.theme}
                </span>
                <p className="text-sm text-stone-600 font-serif italic leading-relaxed line-clamp-4">
                  {ref.snippet}
                </p>
                <p className="text-xs text-stone-400 mt-auto">{ref.daysAgo}d ago</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}


