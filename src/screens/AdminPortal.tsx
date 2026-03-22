import React, { useState } from 'react';

const NAVY = '#1B3A6B';
const PURPLE = '#5B2D8E';
const GOLD = '#B8891A';
const CRIMSON = '#9B2335';

// ── Mock data for admin portal ──────────────────────────────────────────────

const stats = [
  { label: 'Pending Approvals', value: 14, icon: '⏳', color: '#F59E0B' },
  { label: 'Members This Month', value: 37, icon: '👥', color: '#10B981' },
  { label: 'Upcoming Events', value: 6, icon: '📅', color: '#3B82F6' },
  { label: 'Certificates Issued', value: 9, icon: '📜', color: '#8B5CF6' },
];

const pendingMembers = [
  { id: 'm1', name: 'Benjamin Tan Wei Liang', parish: 'Church of St. Ignatius', submitted: '18 Mar 2026', status: 'pending' },
  { id: 'm2', name: 'Angela Rosario Cruz',    parish: 'Church of the Risen Christ', submitted: '17 Mar 2026', status: 'pending' },
  { id: 'm3', name: 'Patrick Lim Jun Jie',   parish: 'St. Joseph\'s Church', submitted: '16 Mar 2026', status: 'pending' },
  { id: 'm4', name: 'Teresa Wong Mei Ling',  parish: 'Church of the Holy Cross', submitted: '15 Mar 2026', status: 'approved' },
  { id: 'm5', name: 'Francis Xavier Perera', parish: 'Church of Our Lady of Lourdes', submitted: '14 Mar 2026', status: 'rejected' },
];

const recentCerts = [
  { id: 'c1', member: 'Maria Josephine Lim',  type: 'Baptism',           issuedOn: '10 Mar 2026' },
  { id: 'c2', member: 'James Lee Boon Kiat', type: 'Confirmation',       issuedOn: '9 Mar 2026' },
  { id: 'c3', member: 'Anna Tan Hwee Cheng', type: 'First Communion',    issuedOn: '8 Mar 2026' },
];

const massTimes = [
  { parish: 'Church of St. Ignatius', sat: ['6:00 PM'], sun: ['7:00 AM', '9:00 AM', '11:00 AM', '5:30 PM'], weekday: '7:00 AM, 6:00 PM' },
  { parish: 'Church of the Risen Christ', sat: ['5:30 PM'], sun: ['8:00 AM', '10:30 AM', '6:00 PM'], weekday: '7:00 AM' },
  { parish: 'St. Joseph\'s Church', sat: ['6:00 PM'], sun: ['7:30 AM', '9:30 AM', '11:30 AM'], weekday: '7:00 AM, 7:00 PM' },
];

const events = [
  { id: 'e1', title: 'Palm Sunday Mass', date: '29 Mar 2026', parish: 'All Parishes',    rsvp: 142, capacity: 200 },
  { id: 'e2', title: 'Chrism Mass',       date: '31 Mar 2026', parish: 'Cathedral of the Good Shepherd', rsvp: 67, capacity: 100 },
  { id: 'e3', title: 'Holy Thursday',     date: '2 Apr 2026',  parish: 'Church of St. Ignatius', rsvp: 89, capacity: 120 },
  { id: 'e4', title: 'Easter Vigil',      date: '4 Apr 2026',  parish: 'Church of St. Bernadette', rsvp: 55, capacity: 80 },
];

const announcements = [
  { id: 'a1', title: 'Holy Week Schedule Update', target: 'All Members', sent: '18 Mar 2026', status: 'sent' },
  { id: 'a2', title: 'Lenten Collection Reminder', target: 'St. Ignatius Parish', sent: '17 Mar 2026', status: 'sent' },
];

// ── Sub-components ──────────────────────────────────────────────────────────

function StatCard({ stat }: { stat: typeof stats[0] }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 flex items-center gap-3">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: stat.color + '20' }}>
        {stat.icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-stone-900">{stat.value}</p>
        <p className="text-xs text-stone-500">{stat.label}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { bg: string; text: string; label: string }> = {
    pending:  { bg: '#FEF3C7', text: '#92400E', label: 'Pending' },
    approved: { bg: '#D1FAE5', text: '#065F46', label: 'Approved' },
    rejected: { bg: '#FEE2E2', text: '#991B1B', label: 'Rejected' },
    sent:     { bg: '#DBEAFE', text: '#1E40AF', label: 'Sent' },
    draft:    { bg: '#F3F4F6', text: '#374151', label: 'Draft' },
  };
  const c = cfg[status] || cfg['draft'];
  return (
    <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: c.bg, color: c.text }}>
      {c.label}
    </span>
  );
}

function DashboardTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s, i) => <StatCard key={i} stat={s} />)}
      </div>

      {/* Recent activity */}
      <div>
        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Pending Approvals</p>
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 divide-y divide-stone-100">
          {pendingMembers.filter(m => m.status === 'pending').slice(0, 3).map(m => (
            <div key={m.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-semibold text-stone-800">{m.name}</p>
                <p className="text-xs text-stone-500">{m.parish}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: '#10B981' }}>
                  Approve
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: '#EF4444' }}>
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick stats chart placeholder */}
      <div>
        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Registrations (Last 6 Months)</p>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
          <div className="flex items-end gap-2 h-28">
            {[12, 18, 9, 25, 31, 37].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-md"
                  style={{ height: `${(v / 37) * 100}%`, background: NAVY + 'CC' }}
                />
                <p className="text-[10px] text-stone-400">
                  {['O', 'N', 'D', 'J', 'F', 'M'][i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MembersTab() {
  const [search, setSearch] = useState('');
  const [memberList, setMemberList] = useState(pendingMembers);

  const filtered = memberList.filter(
    m => m.name.toLowerCase().includes(search.toLowerCase()) || m.parish.toLowerCase().includes(search.toLowerCase())
  );

  function updateStatus(id: string, status: 'approved' | 'rejected') {
    setMemberList(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          type="text"
          placeholder="Search by name or parish…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm text-stone-800 bg-white outline-none focus:ring-2 focus:ring-navy-300"
        />
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 divide-y divide-stone-100">
        {filtered.map(m => (
          <div key={m.id} className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-stone-800">{m.name}</p>
                <p className="text-xs text-stone-500">{m.parish}</p>
                <p className="text-xs text-stone-400 mt-0.5">Submitted: {m.submitted}</p>
              </div>
              <StatusBadge status={m.status} />
            </div>
            {m.status === 'pending' && (
              <div className="flex gap-2 mt-2">
                <button onClick={() => updateStatus(m.id, 'approved')} className="flex-1 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: '#10B981' }}>
                  Approve
                </button>
                <button onClick={() => updateStatus(m.id, 'rejected')} className="flex-1 py-1.5 rounded-lg text-xs font-semibold border border-red-300 text-red-600 bg-white">
                  Reject
                </button>
                <button className="flex-1 py-1.5 rounded-lg text-xs font-semibold border border-stone-200 text-stone-600 bg-white">
                  View
                </button>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-stone-500 text-center py-8">No members found.</p>
        )}
      </div>
    </div>
  );
}

function RecordsTab() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-5">
      <button
        onClick={() => setShowModal(true)}
        className="w-full py-3 rounded-2xl text-sm font-bold text-white shadow-sm"
        style={{ background: NAVY }}
      >
        + Issue New Certificate
      </button>

      <div>
        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Recently Issued</p>
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 divide-y divide-stone-100">
          {recentCerts.map(c => (
            <div key={c.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-semibold text-stone-800">{c.member}</p>
                <p className="text-xs text-stone-500">{c.type} · Issued {c.issuedOn}</p>
              </div>
              <button className="text-xs text-navy-700 font-semibold px-3 py-1.5 rounded-lg border border-stone-200" style={{ color: NAVY }}>
                PDF
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Issue Certificate Modal */}
      {showModal && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setShowModal(false)} />
          <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-[440px] mx-auto bg-white rounded-3xl p-6 shadow-2xl">
            <h2 className="font-bold text-stone-900 mb-4">Issue Certificate</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-stone-600 block mb-1">Member Name</label>
                <input type="text" placeholder="Search member…" className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div>
                <label className="text-xs font-semibold text-stone-600 block mb-1">Sacrament</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm outline-none">
                  <option>Baptism</option>
                  <option>First Communion</option>
                  <option>Confirmation</option>
                  <option>Matrimony</option>
                  <option>Holy Orders</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-stone-600 block mb-1">Date Received</label>
                <input type="date" className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-stone-600 block mb-1">Parish</label>
                <input type="text" placeholder="Parish name…" className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm outline-none" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold text-stone-600">
                Cancel
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: NAVY }}>
                Issue & Save
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function MassTimesTab() {
  return (
    <div className="space-y-4">
      {massTimes.map((p, i) => (
        <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
          <div className="flex items-start justify-between mb-3">
            <p className="font-semibold text-stone-800 text-sm">{p.parish}</p>
            <button className="text-xs font-semibold px-2.5 py-1 rounded-lg border border-stone-200 text-stone-600">Edit</button>
          </div>
          <div className="space-y-1.5 text-xs text-stone-600">
            <div className="flex gap-2">
              <span className="font-semibold w-20 text-stone-500">Saturday</span>
              <span>{p.sat.join(', ')}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-semibold w-20 text-stone-500">Sunday</span>
              <span>{p.sun.join(', ')}</span>
            </div>
            <div className="flex gap-2">
              <span className="font-semibold w-20 text-stone-500">Weekday</span>
              <span>{p.weekday}</span>
            </div>
          </div>
          <button className="mt-3 w-full py-2 rounded-xl text-xs font-semibold border border-stone-200 text-stone-600 bg-stone-50">
            + Add Exceptional Mass
          </button>
        </div>
      ))}
    </div>
  );
}

function EventsTab() {
  return (
    <div className="space-y-4">
      <button className="w-full py-3 rounded-2xl text-sm font-bold text-white shadow-sm" style={{ background: PURPLE }}>
        + Create New Event
      </button>
      <div className="space-y-3">
        {events.map(e => {
          const pct = Math.round((e.rsvp / e.capacity) * 100);
          return (
            <div key={e.id} className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
              <div className="flex items-start justify-between mb-1">
                <p className="font-semibold text-stone-800 text-sm">{e.title}</p>
                <button className="text-xs font-semibold px-2.5 py-1 rounded-lg border border-stone-200 text-stone-600">Edit</button>
              </div>
              <p className="text-xs text-stone-500 mb-3">{e.date} · {e.parish}</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct > 80 ? '#EF4444' : '#10B981' }} />
                </div>
                <p className="text-xs text-stone-600 font-semibold whitespace-nowrap">{e.rsvp}/{e.capacity} RSVPs</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AnnouncementsTab() {
  const [body, setBody] = useState('');

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
        <p className="text-sm font-bold text-stone-800 mb-3">Compose Announcement</p>
        <input type="text" placeholder="Title…" className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm outline-none mb-2 focus:ring-2 focus:ring-purple-300" />
        <select className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm outline-none mb-2">
          <option>All Members</option>
          <option>St. Ignatius Parish</option>
          <option>Church of the Risen Christ</option>
          <option>Youth Members</option>
          <option>RCIA Candidates</option>
        </select>
        <textarea
          rows={3}
          value={body}
          onChange={e => setBody(e.target.value)}
          placeholder="Write your announcement…"
          className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm outline-none resize-none focus:ring-2 focus:ring-purple-300"
        />
        <div className="flex gap-2 mt-3">
          <button className="flex-1 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold text-stone-600">Save Draft</button>
          <button className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: PURPLE }}>Send Now</button>
        </div>
      </div>

      <div>
        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Sent Announcements</p>
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 divide-y divide-stone-100">
          {announcements.map(a => (
            <div key={a.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-semibold text-stone-800">{a.title}</p>
                <p className="text-xs text-stone-500">{a.target} · {a.sent}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main AdminPortal component ───────────────────────────────────────────────

type TabId = 'dashboard' | 'members' | 'records' | 'masstimes' | 'events' | 'announcements';

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'dashboard',     label: 'Dashboard',     icon: '📊' },
  { id: 'members',       label: 'Members',        icon: '👥' },
  { id: 'records',       label: 'Records',        icon: '📜' },
  { id: 'masstimes',     label: 'Mass Times',     icon: '⛪' },
  { id: 'events',        label: 'Events',         icon: '📅' },
  { id: 'announcements', label: 'Announcements',  icon: '📣' },
];

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  const tabContent: Record<TabId, JSX.Element> = {
    dashboard:     <DashboardTab />,
    members:       <MembersTab />,
    records:       <RecordsTab />,
    masstimes:     <MassTimesTab />,
    events:        <EventsTab />,
    announcements: <AnnouncementsTab />,
  };

  const currentTab = TABS.find(t => t.id === activeTab)!;

  return (
    <div className="min-h-screen" style={{ background: '#F1EDE4' }}>
      {/* Top header */}
      <div style={{ background: NAVY }} className="px-5 pt-12 pb-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-white text-xs font-bold uppercase tracking-widest opacity-70">CatholicSG</span>
            <span className="bg-red-500 text-white px-1.5 py-0.5 rounded text-[10px] font-bold">ADMIN</span>
          </div>
          <h1 className="text-white text-xl font-bold">Parish Portal</h1>
        </div>
        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
          <span className="text-white text-sm font-bold">PA</span>
        </div>
      </div>

      {/* Horizontal tab bar */}
      <div className="sticky top-0 z-30 bg-white border-b border-stone-200 px-4 overflow-x-auto">
        <div className="flex gap-0 min-w-max">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-3.5 text-xs font-semibold border-b-2 transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-navy-700 text-navy-700'
                  : 'border-transparent text-stone-500 hover:text-stone-700'
              }`}
              style={{ borderBottomColor: activeTab === tab.id ? NAVY : 'transparent', color: activeTab === tab.id ? NAVY : undefined }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-5 pb-10 max-w-[700px] mx-auto">
        <h2 className="text-base font-bold text-stone-800 mb-4">{currentTab.label}</h2>
        {tabContent[activeTab]}
      </div>
    </div>
  );
}
