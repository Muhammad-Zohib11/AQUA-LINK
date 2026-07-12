import { useState } from 'react'
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'

type TabId = 'dashboard' | 'iot' | 'orders' | 'inventory' | 'analytics'

const kpis = [
  { label: 'Total Revenue', value: 'Rs. 248,750', change: '+18.6% vs yesterday', icon: '💰', color: 'green' },
  { label: 'Average Rating', value: '4.7 / 5.0', change: 'from 256 reviews', icon: '⭐', color: 'amber' },
  { label: 'Delivery Success', value: '98.2%', change: '+2.4% vs yesterday', icon: '🚚', color: 'purple' },
  { label: 'Total Customers', value: '1,256', change: '+12 new today', icon: '👥', color: 'blue' },
]

const iotData = [
  { time: '12AM', waterLevel: 82, aquaScore: 90, tds: 140 },
  { time: '4AM', waterLevel: 78, aquaScore: 91, tds: 145 },
  { time: '8AM', waterLevel: 72, aquaScore: 88, tds: 155 },
  { time: '12PM', waterLevel: 65, aquaScore: 92, tds: 148 },
  { time: '4PM', waterLevel: 78, aquaScore: 93, tds: 143 },
  { time: '8PM', waterLevel: 80, aquaScore: 92, tds: 145 },
  { time: '12AM', waterLevel: 78, aquaScore: 92, tds: 145 },
]

const orders = [
  { id: 'AL-1001', address: 'House #45, Korangi #4', items: '20L x2', price: 700, time: '10:32 AM', status: 'new' as const },
  { id: 'AL-1002', address: 'Block-3, Gulshan', items: '19L x5', price: 2250, time: '10:15 AM', status: 'processing' as const },
  { id: 'AL-1003', address: 'DHA Phase 6', items: '20L x1', price: 350, time: '09:45 AM', status: 'out_for_delivery' as const },
  { id: 'AL-1004', address: 'Saddar Town', items: '19L x10', price: 4500, time: '09:00 AM', status: 'completed' as const },
]

const sparkData = [[4,6,5,8],[7,5,8,9],[6,7,8,7],[5,6,7,8]]
const colorMap: Record<string, string> = { green: '#16a34a', amber: '#d97706', purple: '#7c3aed', blue: '#2563eb' }
const statusColors: Record<string, string> = { new: 'bg-blue-100 text-blue-700', processing: 'bg-yellow-100 text-yellow-700', out_for_delivery: 'bg-purple-100 text-purple-700', completed: 'bg-green-100 text-green-700' }
const statusLabels: Record<string, string> = { new: 'New', processing: 'Processing', out_for_delivery: 'On Way', completed: 'Done' }

export default function VendorDashboardScreen() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const tabs: { id: TabId; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'iot', label: 'IoT' },
    { id: 'orders', label: 'Orders' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'analytics', label: 'Analytics' },
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-8">
      {/* App bar */}
      <div className="sticky top-9 z-30 bg-slate-900 border-b border-slate-700 px-4 py-3">
        <div className="flex items-center justify-between mb-1">
          <AquaLinkLogo size="sm" variant="light" />
          <span className="flex items-center gap-1 bg-green-900/50 text-green-400 text-xs px-2.5 py-1 rounded-full font-semibold border border-green-700">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" /> All Systems OK
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-white text-sm">Welcome back, Ali Raza 👋</p>
            <p className="text-slate-400 text-xs">14 July 2025</p>
          </div>
          <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors">
            🔄 Refresh
          </button>
        </div>
        {/* Tab row */}
        <div className="flex gap-1 mt-3 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* KPI cards */}
        <div className="grid grid-cols-2 gap-3">
          {kpis.map((kpi, i) => (
            <div key={kpi.label} className="bg-slate-800 rounded-2xl p-3.5">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-base" style={{ backgroundColor: `${colorMap[kpi.color]}20` }}>
                  {kpi.icon}
                </div>
                <span className="text-[10px] text-green-400 font-semibold">{kpi.change.startsWith('+') ? '↑' : ''}</span>
              </div>
              <p className="text-slate-400 text-[10px] mb-0.5">{kpi.label}</p>
              <p className="font-bold text-white text-sm">{kpi.value}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">{kpi.change}</p>
            </div>
          ))}
        </div>

        {/* IoT Chart */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-xs">IoT Data Feed (Last 24 Hours)</h3>
            <button className="text-xs text-slate-400 bg-slate-700 px-2 py-0.5 rounded-lg">24h ▾</button>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={iotData}>
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: 8, fontSize: 11 }} />
              <Line type="monotone" dataKey="waterLevel" stroke="#0ea5e9" strokeWidth={2} dot={false} name="Water Level %" />
              <Line type="monotone" dataKey="aquaScore" stroke="#16a34a" strokeWidth={2} dot={false} name="AquaScore" />
              <Line type="monotone" dataKey="tds" stroke="#8b5cf6" strokeWidth={2} dot={false} name="TDS ppm" />
            </LineChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-5 gap-1.5 mt-3">
            {[
              { label: 'Water Level', value: '78%', color: 'text-blue-400', status: 'Good' },
              { label: 'AquaScore', value: '92/100', color: 'text-green-400', status: 'Excellent' },
              { label: 'TDS Level', value: '145 ppm', color: 'text-purple-400', status: 'Normal' },
              { label: 'pH Level', value: '7.3', color: 'text-cyan-400', status: 'Good' },
              { label: 'Temp', value: '22.4°C', color: 'text-amber-400', status: 'Normal' },
            ].map(m => (
              <div key={m.label} className="bg-slate-700/50 rounded-xl p-1.5 text-center">
                <p className="text-[8px] text-slate-400 leading-tight">{m.label}</p>
                <p className={`text-[10px] font-bold ${m.color}`}>{m.value}</p>
                <p className="text-[8px] text-slate-500">{m.status}</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slate-500 text-center mt-2">● Live updates every 60 seconds</p>
        </div>

        {/* Orders */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-xs">Order Processing</h3>
            <button className="text-xs text-blue-400">View All →</button>
          </div>
          <div className="flex flex-col gap-2">
            {orders.map(order => (
              <div key={order.id} className="bg-slate-700/50 rounded-xl p-3 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-bold text-white">#{order.id}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${statusColors[order.status]}`}>{statusLabels[order.status]}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate">{order.address} · {order.items}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-green-400">Rs. {order.price}</p>
                  <p className="text-[10px] text-slate-500">{order.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-xs">Inventory Summary</h3>
            <button className="text-xs text-blue-400">View Inventory →</button>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={90} height={90}>
              <PieChart>
                <Pie data={[{ value: 240 }, { value: 260 }]} cx="50%" cy="50%" innerRadius={28} outerRadius={40} startAngle={90} endAngle={-270} dataKey="value">
                  <Cell fill="#2563eb" />
                  <Cell fill="#334155" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1">
              <p className="text-xs text-slate-400">20L Bottles</p>
              <p className="font-bold text-white text-sm">240 / 500</p>
              <p className="text-[10px] text-slate-500">Available Stock</p>
              <div className="mt-2 flex flex-col gap-1">
                {[['5L Bottles', '320 in stock'], ['10L Bottles', '180 in stock'], ['19L Bottles', '150 in stock']].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-[10px]">
                    <span className="text-slate-400">{k}</span>
                    <span className="text-white font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Analytics */}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white text-xs">Business Analytics (This Month)</h3>
            <button className="text-xs text-blue-400">Full Report →</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Revenue', value: 'Rs. 248,750', change: '+18.6%', data: sparkData[0] },
              { label: 'Orders', value: '362', change: '+14.2%', data: sparkData[1] },
              { label: 'Top Product', value: '20L Bottle', change: '1,256 Sold', data: sparkData[2] },
              { label: 'Satisfaction', value: '94%', change: '+3%', data: sparkData[3] },
            ].map(item => (
              <div key={item.label} className="bg-slate-700/50 rounded-xl p-3">
                <p className="text-[10px] text-slate-400">{item.label}</p>
                <p className="text-sm font-bold text-white">{item.value}</p>
                <p className="text-[10px] text-green-400 font-semibold">{item.change}</p>
                <div className="mt-1">
                  <ResponsiveContainer width="100%" height={30}>
                    <AreaChart data={item.data.map((v, i) => ({ v, i }))}>
                      <Area type="monotone" dataKey="v" stroke="#0ea5e9" fill="#0ea5e920" strokeWidth={1.5} dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
