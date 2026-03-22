import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { familyMembers } from '../data/mockUser';
import { FamilyMember, SacramentType, Sacrament } from '../types';

const NAVY = '#1B3A6B';

const SACRAMENT_CONFIG: Record<SacramentType, { icon: string; bg: string; colour: string }> = {
  'Baptism':           { icon: '💧', bg: '#DBEAFE', colour: '#1E40AF' },
  'First Communion':   { icon: '✝️', bg: '#FEF9C3', colour: '#854D0E' },
  'Confirmation':      { icon: '🕊️', bg: '#EDE9FE', colour: '#5B21B6' },
  'Matrimony':         { icon: '💍', bg: '#FCE7F3', colour: '#9D174D' },
  'Anointing of the Sick': { icon: '🙏', bg: '#D1FAE5', colour: '#065F46' },
  'Holy Orders':       { icon: '⛪', bg: '#FEE2E2', colour: '#991B1B' },
};

function SacramentBadge({ sacrament }: { sacrament: Sacrament }) {
  const cfg = SACRAMENT_CONFIG[sacrament.type];
  return (
    <span
      title={`${sacrament.type}: ${sacrament.date}`}
      className="inline-flex items-center justify-center w-7 h-7 rounded-full text-sm"
      style={{ background: cfg.bg }}
    >
      {cfg.icon}
    </span>
  );
}

function MemberCard({
  member,
  isUser,
  onSelect,
  isSelected,
}: {
  member: FamilyMember;
  isUser: boolean;
  onSelect: (m: FamilyMember) => void;
  isSelected: boolean;
}) {
  return (
    <button
      onClick={() => onSelect(member)}
      className={`flex flex-col items-center gap-1.5 p-2.5 rounded-2xl border-2 transition-all cursor-pointer min-w-[90px] max-w-[100px] ${
        isSelected
          ? 'border-navy-700 shadow-md'
          : isUser
          ? 'border-gold-400 shadow-sm'
          : 'border-stone-200 bg-white hover:border-stone-300'
      }`}
      style={{
        borderColor: isSelected ? NAVY : isUser ? '#B8891A' : undefined,
        background: isSelected ? '#EEF3FB' : isUser ? '#FDFAED' : 'white',
      }}
    >
      {/* Avatar */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-base"
        style={{ background: isUser ? '#B8891A' : NAVY }}
      >
        {member.name.split(' ')[0][0]}
        {member.name.split(' ').slice(-1)[0][0]}
      </div>
      {/* Name */}
      <p className="text-[11px] font-semibold text-stone-800 text-center leading-tight whitespace-nowrap overflow-hidden text-ellipsis w-full">
        {member.name.split(' ')[0]}
      </p>
      <p className="text-[10px] text-stone-400 text-center leading-tight">{member.relationship}</p>
      {/* Sacrament badges */}
      <div className="flex flex-wrap gap-0.5 justify-center">
        {member.sacraments.slice(0, 3).map((s, i) => (
          <span key={i} className="text-xs" title={s.type}>
            {SACRAMENT_CONFIG[s.type].icon}
          </span>
        ))}
        {member.sacraments.length > 3 && (
          <span className="text-[10px] text-stone-400">+{member.sacraments.length - 3}</span>
        )}
      </div>
    </button>
  );
}

export default function FamilyTreeScreen() {
  const navigate = useNavigate();
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);

  // Group by generation
  const byGen = [0, 1, 2, 3].map((g) =>
    familyMembers.filter((m) => m.generation === g).sort((a, b) => a.col - b.col)
  );

  const genLabels = ['Grandparents', 'Parents', 'You & Siblings', 'Children'];

  return (
    <div className="min-h-screen" style={{ background: '#FBF7EE' }}>
      {/* Header */}
      <div style={{ background: NAVY }} className="px-5 pt-12 pb-5">
        <button onClick={() => navigate('/profile')} className="flex items-center gap-1.5 text-white/70 text-sm mb-3 hover:text-white">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Profile
        </button>
        <h1 className="text-white text-xl font-bold">Family Tree</h1>
        <p className="text-white/60 text-xs mt-1">Tap a family member to view their sacramental journey</p>
      </div>

      <div className="px-4 py-5 overflow-x-auto">
        {/* Tree */}
        <div className="space-y-6 min-w-max mx-auto">
          {byGen.map((gen, gi) => {
            if (gen.length === 0) return null;
            return (
              <div key={gi}>
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3 text-center">{genLabels[gi]}</p>
                <div className="flex gap-4 justify-center">
                  {gen.map((m) => (
                    <MemberCard
                      key={m.id}
                      member={m}
                      isUser={!!m.isUser}
                      onSelect={setSelectedMember}
                      isSelected={selectedMember?.id === m.id}
                    />
                  ))}
                </div>
                {/* Connector lines (simplified) */}
                {gi < byGen.length - 1 && byGen[gi + 1].length > 0 && (
                  <div className="flex justify-center mt-3">
                    <div className="w-0.5 h-5" style={{ background: '#C8B89A' }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Member detail drawer */}
      {selectedMember && (
        <div className="fixed inset-x-0 bottom-0 z-50 max-w-[480px] mx-auto" onClick={(e) => e.stopPropagation()}>
          <div className="bg-white rounded-t-3xl shadow-2xl px-5 pt-5 pb-24 max-h-[60vh] overflow-y-auto">
            <div className="w-10 h-1 bg-stone-200 rounded-full mx-auto mb-5" />

            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                     style={{ background: selectedMember.isUser ? '#B8891A' : NAVY }}>
                  {selectedMember.name.split(' ')[0][0]}
                  {selectedMember.name.split(' ').slice(-1)[0][0]}
                </div>
                <div>
                  <p className="font-bold text-stone-900">{selectedMember.name}</p>
                  <p className="text-sm text-stone-500">{selectedMember.relationship} · {selectedMember.homeParish}</p>
                </div>
              </div>
              <button onClick={() => setSelectedMember(null)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {selectedMember.sacraments.length > 0 ? (
              <>
                <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Sacramental Journey</p>
                <div className="space-y-2">
                  {selectedMember.sacraments.map((s, i) => {
                    const cfg = SACRAMENT_CONFIG[s.type];
                    return (
                      <div key={i} className="flex items-center gap-3 py-2 border-b border-stone-100">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-base flex-shrink-0"
                             style={{ background: cfg.bg }}>
                          {cfg.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-stone-800">{s.type}</p>
                          <p className="text-xs text-stone-500">{s.date} · {s.parish}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <p className="text-sm text-stone-500 text-center py-4">No sacramental records yet.</p>
            )}
          </div>
        </div>
      )}

      {/* Overlay to close drawer */}
      {selectedMember && (
        <div
          className="fixed inset-0 bg-black/30 z-40"
          onClick={() => setSelectedMember(null)}
          style={{ maxWidth: 480, left: '50%', transform: 'translateX(-50%)' }}
        />
      )}
    </div>
  );
}
