import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { currentUser } from '../data/mockUser';
import { SacramentType } from '../types';

const NAVY = '#1B3A6B';
const GOLD = '#B8891A';

const SACRAMENT_CONFIG: Record<SacramentType, { icon: string; colour: string; bg: string }> = {
  'Baptism':           { icon: '💧', colour: '#1E40AF', bg: '#DBEAFE' },
  'First Communion':   { icon: '✝️', colour: '#854D0E', bg: '#FEF9C3' },
  'Confirmation':      { icon: '🕊️', colour: '#5B21B6', bg: '#EDE9FE' },
  'Matrimony':         { icon: '💍', colour: '#9D174D', bg: '#FCE7F3' },
  'Anointing of the Sick': { icon: '🙏', colour: '#065F46', bg: '#D1FAE5' },
  'Holy Orders':       { icon: '⛪', colour: '#991B1B', bg: '#FEE2E2' },
};

// QR code pattern for the CatholicID card
function QRCode({ size = 60 }: { size?: number }) {
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,0,1,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,0,1,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,0,1,0,1,0,1,0,1,0,1,1,0,1,1],
    [0,1,0,0,1,0,0,0,0,1,0,1,0,0,0,1,0,0,1,0,0],
    [1,1,1,0,1,1,1,0,1,0,1,0,1,0,1,1,0,1,1,0,1],
    [0,0,1,0,0,1,0,0,0,1,0,1,0,0,0,0,1,0,0,1,0],
    [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
    [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,1,0,1,0,1,0],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,0,1,0,0,1,1,0],
    [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,0,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,0,0,0,0,1,0,1,1,0,0],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,0,0,1,1,0,1,0],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
  ];
  const cellSize = size / pattern[0].length;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {pattern.map((row, ri) =>
        row.map((cell, ci) =>
          cell === 1 ? (
            <rect
              key={`${ri}-${ci}`}
              x={ci * cellSize}
              y={ri * cellSize}
              width={cellSize}
              height={cellSize}
              fill="#1B3A6B"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export default function ProfileScreen() {
  const navigate = useNavigate();
  const [expandedSacrament, setExpandedSacrament] = useState<number | null>(null);

  return (
    <div className="min-h-screen pb-8" style={{ background: '#FBF7EE' }}>
      {/* Header */}
      <div style={{ background: NAVY }} className="px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-white text-xl font-bold">My Profile</h1>
          <button className="text-white/70 hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="px-4 -mt-2 space-y-4 pb-6">
        {/* ── CatholicID Card ── */}
        <div className="rounded-2xl overflow-hidden shadow-lg fade-up" style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #0F2040 100%)' }}>
          {/* Card top */}
          <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                <rect x="12" y="2" width="4" height="24" rx="2" fill="white" fillOpacity="0.9"/>
                <rect x="4" y="10" width="20" height="4" rx="2" fill="white" fillOpacity="0.9"/>
              </svg>
              <div>
                <p className="text-white font-bold text-sm tracking-wide leading-none">CATHOLICS SG</p>
                <p className="text-white/50 text-[9px] uppercase tracking-widest">Catholic Identity Card</p>
              </div>
            </div>
            {currentUser.verified && (
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-300 bg-emerald-900/40 px-2 py-1 rounded-full">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                Verified
              </span>
            )}
          </div>

          {/* Card body */}
          <div className="px-5 py-4 flex items-end justify-between">
            <div className="flex-1 min-w-0 mr-4">
              <p className="text-white/60 text-[10px] uppercase tracking-wider mb-0.5">Name</p>
              <p className="text-white font-bold text-lg leading-tight">{currentUser.name}</p>
              <p className="text-white/80 text-xs mt-0.5">{currentUser.homeParish}</p>

              <div className="mt-3 space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-white/50 text-[10px] uppercase tracking-wider w-20">CatholicID</p>
                  <p className="text-gold-300 font-mono font-bold text-xs" style={{ color: '#C8973A' }}>{currentUser.catholicId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-white/50 text-[10px] uppercase tracking-wider w-20">Date of Birth</p>
                  <p className="text-white/80 text-xs">{currentUser.dateOfBirth}</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-white/50 text-[10px] uppercase tracking-wider w-20">Member Since</p>
                  <p className="text-white/80 text-xs">{currentUser.memberSince}</p>
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 flex flex-col items-center gap-1">
              <div className="bg-white p-1.5 rounded-lg">
                <QRCode size={68} />
              </div>
              <p className="text-white/40 text-[9px]">Tap to scan</p>
            </div>
          </div>
        </div>

        {/* ── Sacramental Timeline ── */}
        <div className="card overflow-hidden fade-up">
          <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between">
            <p className="font-bold text-stone-800 text-sm">Sacramental Journey</p>
            <span className="text-xs text-stone-400">{currentUser.sacraments.length} milestones</span>
          </div>
          <div className="px-4 py-4">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-3 bottom-3 w-0.5" style={{ background: '#E5E0D8' }} />
              
              <div className="space-y-0">
                {currentUser.sacraments.map((sac, idx) => {
                  const cfg = SACRAMENT_CONFIG[sac.type];
                  const isExpanded = expandedSacrament === idx;
                  return (
                    <div key={idx} className="relative">
                      <button
                        onClick={() => setExpandedSacrament(isExpanded ? null : idx)}
                        className="w-full flex items-start gap-4 py-3 text-left"
                      >
                        {/* Icon */}
                        <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white"
                             style={{ background: cfg.bg }}>
                          <span className="text-lg">{cfg.icon}</span>
                        </div>
                        {/* Content */}
                        <div className="flex-1 min-w-0 pt-0.5">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-stone-800 text-sm">{sac.type}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                    style={{ background: cfg.bg, color: cfg.colour }}>
                                {sac.date.split(' ').slice(-1)[0]}
                              </span>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5">
                                <polyline points={isExpanded ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                              </svg>
                            </div>
                          </div>
                          {isExpanded ? (
                            <div className="mt-1 fade-up">
                              <p className="text-xs text-stone-600 font-semibold">{sac.date}</p>
                              <p className="text-xs text-stone-500 mt-0.5">{sac.parish}</p>
                              {sac.notes && <p className="text-xs text-stone-400 italic mt-0.5">{sac.notes}</p>}
                              <button className="mt-1.5 text-xs font-semibold flex items-center gap-1" style={{ color: NAVY }}>
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                                View certificate
                              </button>
                            </div>
                          ) : (
                            <p className="text-xs text-stone-500 mt-0.5">{sac.parish}</p>
                          )}
                        </div>
                      </button>
                      {idx < currentUser.sacraments.length - 1 && <div className="h-px bg-stone-50 ml-14" />}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ── Quick links ── */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/profile/family-tree')}
            className="card p-4 text-left hover:shadow-md transition-shadow active:scale-[0.97]"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2" style={{ background: '#EEF3FB' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <p className="font-bold text-stone-800 text-sm">Family Tree</p>
            <p className="text-xs text-stone-500 mt-0.5">3 generations · 9 members</p>
          </button>

          <button className="card p-4 text-left hover:shadow-md transition-shadow active:scale-[0.97]">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2" style={{ background: '#FDFAED' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <p className="font-bold text-stone-800 text-sm">Documents</p>
            <p className="text-xs text-stone-500 mt-0.5">4 certificates on file</p>
          </button>
        </div>

        {/* ── Privacy controls ── */}
        <div className="card p-4">
          <p className="font-bold text-stone-800 text-sm mb-3">Privacy Controls</p>
          {[
            { label: 'Sacramental records visible to', value: 'Me & Parish Admin' },
            { label: 'Family tree visible to', value: 'Family members' },
            { label: 'CatholicID visible to', value: 'Everyone' },
          ].map((item, i) => (
            <div key={i} className={`flex items-center justify-between py-2 ${i < 2 ? 'border-b border-stone-100' : ''}`}>
              <span className="text-xs text-stone-600">{item.label}</span>
              <span className="text-xs font-semibold text-stone-700 flex items-center gap-1">
                {item.value}
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
              </span>
            </div>
          ))}
        </div>

        {/* ── Admin portal link ── */}
        <button
          onClick={() => window.open('/admin', '_blank')}
          className="w-full card p-4 flex items-center justify-between text-left hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#EEF3FB' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1"/>
                <rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/>
                <rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
            </div>
            <div>
              <p className="font-bold text-stone-800 text-sm">Parish Admin Portal</p>
              <p className="text-xs text-stone-500">Manage records, events, and mass times</p>
            </div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </div>
  );
}
