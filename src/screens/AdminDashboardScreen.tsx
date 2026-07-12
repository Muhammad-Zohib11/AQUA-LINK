import { useState } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'

const stats = [
  { label: 'Overall Quality Index', value: '78/100', sub: 'Good', color: 'blue', bar: 78 },
  { label: 'Good Quality Areas', value: '62%', sub: '', color: 'green', bar: 62 },
  { label: 'Moderate Areas', value: '28%', sub: '', color: 'amber', bar: 28 },
  { label: 'Poor Quality Areas', value: '10%', sub: '', color: 'red', bar: 10 },
  { label: 'Total Vendors', value: '186', sub: 'Active Vendors', color: 'blue', bar: 0 },
  { label: 'Total Consumers', value: '12,458', sub: 'Registered', color: 'blue', bar: 0 },
]

const districts = [
  { name: 'Gadap Town', score: 82, x: 80, y: 40, w: 60, h: 45 },
  { name: 'North Karachi', score: 75, x: 145, y: 30, w: 65, h: 50 },
  { name: 'Shah Faisal', score: 68, x: 230, y: 50, w: 55, h: 40 },
  { name: 'Kemari', score: 55, x: 30, y: 100, w: 50, h: 45 },
  { name: 'Lyari', score: 45, x: 80, y: 100, w: 55, h: 40 },
  { name: 'Saddar', score: 72, x: 140, y: 95, w: 50, h: 40 },
  { name: 'Korangi', score: 85, x: 235, y: 95, w: 60, h: 45 },
  { name: 'Malir', score: 78, x: 300, y: 70, w: 55, h: 45 },
  { name: 'Clifton', score: 88, x: 130, y: 145, w: 55, h: 40 },
  { name: 'DHA', score: 90, x: 195, y: 145, w: 50, h: 40 },
  { name: 'Harbour', score: 35, x: 50, y: 155, w: 70, h: 40 },
]

const pendingVendors = [
  { id: 'V1', name: 'Pure Drop Water', location: 'Korangi Industrial Area', date: '12 Jul 2025', status: 'pending_review' as const },
  { id: 'V2', name: 'Al-Noor Springs', location: 'Landhi Karachi', date: '11 Jul 2025', status: 'pending_review' as const },
  { id: 'V3', name: 'H2O Fresh Water', location: 'Gulshan-e-Jauhar', date: '10 Jul 2025', status: 'pending_review' as const },
  { id: 'V4', name: 'Crystal Pure Water', location: 'North Nazimabad', date: '09 Jul 2025', status: 'pending_review' as const },
  { id: 'V5', name: 'Aqua Life Suppliers', location: 'Malir Halt Karachi', date: '08 Jul 2025', status: 'pending_review' as const },
]

const complaints = [
  { id: 'C-2031', priority: 'high' as const, description: 'Foul smell in delivered water', location: 'Korangi #4', timeAgo: '2h ago', status: 'in_progress' as const },
  { id: 'C-2030', priority: 'high' as const, description: 'TDS level exceeded 400 ppm', location: 'Landhi', timeAgo: '4h ago', status: 'assigned' as const },
  { id: 'C-2029', priority: 'medium' as const, description: 'Delayed delivery by 3 hours', location: 'Gulshan', timeAgo: '6h ago', status: 'assigned' as const },
  { id: 'C-2028', priority: 'low' as const, description: 'Invoice mismatch', location: 'Saddar', timeAgo: '1d ago', status: 'open' as const },
]

const districtColor = (score: number) =>
  score >= 80 ? '#16a34a' : score >= 60 ? '#d97706' : score >= 40 ? '#ea580c' : '#dc2626'

const barColor: Record<string, string> = { blue: 'bg-blue-500', green: 'bg-green-500', amber: 'bg-amber-500', red: 'bg-red-500' }
const priorityIcon: Record<string, string> = { high: '🔴', medium: '🟡', low: '🟢' }
const statusBadge: Record<string, string> = { in_progress: 'bg-blue-100 text-blue-700', assigned: 'bg-yellow-100 text-yellow-700', open: 'bg-slate-100 text-slate-600' }

export default function AdminDashboardScreen() {
  const [complaintFilter, setComplaintFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all')

  const filteredComplaints = complaintFilter === 'all' ? complaints : complaints.filter(c => c.priority === complaintFilter)

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-8">
      {/* App bar */}
      <div className="sticky top-9 z-30 bg-slate-900 border-b border-slate-700 px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <AquaLinkLogo size="sm" variant="light" />
          <div className="flex items-center gap-2">
            <button className="relative text-xl">🔔<span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] font-bold text-white flex items-center justify-center">5</span></button>
            <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">AD</div>
          </div>
        </div>
        <h1 className="font-bold text-white text-sm">Admin / Regulator Dashboard</h1>
        <p className="text-slate-400 text-xs">Regional Water Quality Overview — Karachi, Pakistan</p>
        <button className="mt-2 flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors">
          ⬇ Export Report
        </button>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map(s => (
            <div key={s.label} className="bg-slate-800 rounded-2xl p-3">
              <p className="text-[10px] text-slate-400 mb-0.5">{s.label}</p>
              <p className="text-lg font-bold text-white">{s.value}</p>
              {s.sub && <p className="text-[10px] text-slate-500">{s.sub}</p>}
              {s.bar > 0 && (
                <div className="mt-1.5 h-1.5 bg-slate-700 rounded-full">
                  <div className={`h-full rounded-full ${barColor[s.color]}`} style={{ width: `${s.bar}%` }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Heatmap */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-xs">Water Quality Heat Map ⓘ</h3>
          </div>
          <div className="bg-slate-700 rounded-xl overflow-hidden">
            <svg viewBox="0 0 380 210" className="w-full" style={{ height: 180 }}>
              {districts.map(d => (
                <g key={d.name}>
                  <rect x={d.x} y={d.y} width={d.w} height={d.h} fill={districtColor(d.score)} fillOpacity={0.8} rx={4} stroke="rgba(255,255,255,0.15)" strokeWidth={1} />
                  <text x={d.x + d.w / 2} y={d.y + d.h / 2} textAnchor="middle" dominantBaseline="middle" fontSize="7" fill="white" fontWeight="bold">{d.name}</text>
                  <text x={d.x + d.w / 2} y={d.y + d.h / 2 + 9} textAnchor="middle" dominantBaseline="middle" fontSize="7" fill="rgba(255,255,255,0.8)">{d.score}</text>
                </g>
              ))}
            </svg>
          </div>
          <div className="flex gap-3 mt-2 flex-wrap">
            {[['#16a34a', '80–100 Good'], ['#d97706', '60–79 Moderate'], ['#ea580c', '40–59 Poor'], ['#dc2626', '0–39 Unsafe']].map(([c, l]) => (
              <div key={l} className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
                <span className="text-[10px] text-slate-400">{l}</span>
              </div>
            ))}
          </div>
          <p className="text-[9px] text-slate-500 mt-1">● Source: AquaLink IoT Network</p>
        </div>

        {/* Pending vendors */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-xs">Vendors Pending Verification</h3>
            <button className="text-xs text-blue-400">View All →</button>
          </div>
          <div className="flex flex-col gap-2">
            {pendingVendors.map(v => (
              <div key={v.id} className="flex items-center gap-3 py-2 border-b border-slate-700 last:border-0">
                <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center text-sm">🏭</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{v.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{v.location} · {v.date}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] bg-yellow-900/50 text-yellow-400 border border-yellow-700 px-1.5 py-0.5 rounded-full font-semibold">Pending</span>
                  <button className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-lg font-semibold hover:bg-blue-700">Review</button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-700">
            <span className="text-[10px] text-slate-500">Showing 1-5 of 15 vendors</span>
            <div className="flex gap-1">
              {[1, 2, 3].map(p => (
                <button key={p} className={`w-6 h-6 rounded text-[10px] font-bold ${p === 1 ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}>{p}</button>
              ))}
              <button className="w-6 h-6 text-slate-400 text-[10px]">›</button>
            </div>
          </div>
        </div>

        {/* Complaints */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-xs">Unresolved Complaints</h3>
            <button className="text-xs text-blue-400">View All →</button>
          </div>
          <div className="flex gap-1.5 mb-3 overflow-x-auto scrollbar-hide">
            {(['all', 'high', 'medium', 'low'] as const).map(f => {
              const counts: Record<typeof f, number> = { all: 25, high: 7, medium: 11, low: 7 }
              return (
                <button
                  key={f}
                  onClick={() => setComplaintFilter(f)}
                  className={`flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors ${complaintFilter === f ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400 hover:text-white'}`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
                </button>
              )
            })}
          </div>
          <div className="flex flex-col gap-2">
            {filteredComplaints.map(c => (
              <div key={c.id} className="bg-slate-700/50 rounded-xl p-3">
                <div className="flex items-start gap-2">
                  <span className="text-sm">{priorityIcon[c.priority]}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[10px] text-slate-400 font-mono">#{c.id}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${statusBadge[c.status]}`}>
                        {c.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-white">{c.description}</p>
                    <p className="text-[10px] text-slate-400">📍 {c.location} · {c.timeAgo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-2 text-xs text-blue-400 font-semibold">View All Complaints →</button>
        </div>

        {/* Analytics */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <h3 className="font-bold text-white text-xs mb-3">Key Analytics (This Month)</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Quality Tests', value: '1,248', change: '+18.5%' },
              { label: 'Avg Quality Score', value: '74.6', change: '+6.3%' },
              { label: 'Compliance Rate', value: '92.4%', change: '+4.7%' },
              { label: 'Total Complaints', value: '142', change: '+12.8%' },
              { label: 'Resolved', value: '98', change: '+8.6%' },
              { label: 'Resolution Rate', value: '69.0%', change: '+6.2%' },
            ].map(item => (
              <div key={item.label} className="bg-slate-700/50 rounded-xl p-2.5">
                <p className="text-[10px] text-slate-400">{item.label}</p>
                <p className="text-sm font-bold text-white">{item.value}</p>
                <p className="text-[10px] text-green-400 font-semibold">{item.change}</p>
              </div>
            ))}
          </div>
          <button className="mt-3 text-xs text-blue-400 font-semibold">Generate Monthly Report →</button>
        </div>
      </div>
    </div>
  )
}
