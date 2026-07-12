import { useState, useEffect } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'

interface DeliveryTrackingScreenProps {
  onBack: () => void
}

type MapPosition = { x: number; y: number }

const truckPath: MapPosition[] = [
  { x: 80, y: 60 },
  { x: 110, y: 80 },
  { x: 150, y: 100 },
  { x: 190, y: 120 },
  { x: 230, y: 140 },
  { x: 260, y: 160 },
  { x: 290, y: 180 },
  { x: 310, y: 200 },
]
const destination: MapPosition = { x: 320, y: 210 }

const roads = [
  { x1: 0, y1: 80, x2: 430, y2: 80 },
  { x1: 0, y1: 160, x2: 430, y2: 160 },
  { x1: 100, y1: 0, x2: 100, y2: 260 },
  { x1: 220, y1: 0, x2: 220, y2: 260 },
  { x1: 330, y1: 0, x2: 330, y2: 260 },
  { x1: 0, y1: 40, x2: 200, y2: 180 },
  { x1: 150, y1: 0, x2: 430, y2: 200 },
]

const areaLabels = [
  { x: 20, y: 20, label: 'KORANGI IND. AREA' },
  { x: 240, y: 30, label: 'LANDHI' },
  { x: 10, y: 130, label: 'ZAMAN TOWN' },
  { x: 120, y: 200, label: 'KORANGI 4' },
  { x: 240, y: 200, label: 'KORANGI 5' },
  { x: 370, y: 100, label: 'KORANGI 6' },
  { x: 370, y: 200, label: 'QASIMABAD' },
]

export default function DeliveryTrackingScreen({ onBack }: DeliveryTrackingScreenProps) {
  const [truckIndex, setTruckIndex] = useState(0)
  const [eta, setEta] = useState(18)

  useEffect(() => {
    const id = setInterval(() => {
      setTruckIndex(i => (i + 1) % truckPath.length)
    }, 2000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => setEta(e => Math.max(0, e - 1)), 60000)
    return () => clearInterval(id)
  }, [])

  const truck = truckPath[truckIndex]
  const nextTruck = truckPath[Math.min(truckIndex + 1, truckPath.length - 1)]

  const routePoints = truckPath
    .slice(truckIndex)
    .concat([destination])
    .map(p => `${p.x},${p.y}`)
    .join(' ')

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top bar */}
      <div className="sticky top-9 z-30 bg-gradient-to-r from-blue-800 to-sky-700 px-4 py-3 flex items-center justify-between shadow-lg">
        <button onClick={onBack} className="text-white text-xl">←</button>
        <AquaLinkLogo size="sm" variant="light" />
        <button className="text-white text-xl">⋯</button>
      </div>

      {/* Map area */}
      <div className="relative bg-slate-200 overflow-hidden" style={{ height: '55vh' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-blue-100" />
        {/* SVG map */}
        <svg className="absolute inset-0 w-full h-full">
          {roads.map((r, i) => (
            <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
          ))}
          {roads.map((r, i) => (
            <line key={`w${i}`} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="white" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 12" />
          ))}
          {/* Route line */}
          <polyline points={routePoints} fill="none" stroke="#1e40af" strokeWidth="3" strokeDasharray="6 4" strokeLinecap="round" />
          {/* Destination */}
          <circle cx={destination.x} cy={destination.y} r="10" fill="#1e40af" />
          <text x={destination.x} y={destination.y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="10" fill="white">🏠</text>
        </svg>
        {/* Area labels */}
        {areaLabels.map((a, i) => (
          <div key={i} className="absolute text-[8px] font-bold text-slate-500 whitespace-nowrap" style={{ left: a.x, top: a.y }}>{a.label}</div>
        ))}
        {/* Animated truck */}
        <div
          className="absolute transition-all duration-1000"
          style={{ left: truck.x - 24, top: truck.y - 18 }}
        >
          <div className="bg-white rounded-xl px-2 py-1.5 shadow-lg border border-blue-100 flex items-center gap-1">
            <span className="text-base">🚚</span>
            <span className="text-[9px] font-bold text-blue-700 whitespace-nowrap">AquaLink</span>
          </div>
          <div className="w-2 h-2 bg-white rotate-45 mx-auto -mt-1 shadow" />
        </div>
        {/* Destination label */}
        <div className="absolute text-[9px] font-bold text-blue-800 bg-white/90 rounded-lg px-1.5 py-0.5 shadow" style={{ left: destination.x - 40, top: destination.y + 15 }}>
          📍 House #45
        </div>
        {/* Floating buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button className="w-8 h-8 bg-white rounded-xl shadow flex items-center justify-center text-sm">🎯</button>
          <button className="w-8 h-8 bg-white rounded-xl shadow flex items-center justify-center text-sm">🚦</button>
        </div>
        {/* Status banner */}
        <div className="absolute top-3 left-3 right-14 bg-white rounded-xl shadow-lg p-2.5 border border-slate-100">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-slate-800">Live Delivery Tracking</span>
          </div>
          <p className="text-xs text-slate-500">Your order is on the way!</p>
          <p className="text-sm font-bold text-blue-700">Estimated Arrival: {eta} min</p>
        </div>
      </div>

      {/* Bottom sheet */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-4 shadow-2xl z-10 px-4 pt-4 pb-8 overflow-y-auto">
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4" />
        {/* Row 1 */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[
            { icon: '🧴', title: '18 Bottles', sub: '20L Each' },
            { icon: '📦', title: '#AL-20250714-7856', sub: <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full text-[10px] font-semibold">Confirmed</span> },
            { icon: '⏱️', title: `${eta} min`, sub: '2.4 km away' },
          ].map((item, i) => (
            <div key={i} className="bg-slate-50 rounded-xl p-2.5 text-center">
              <span className="text-lg">{item.icon}</span>
              <p className="text-xs font-bold text-slate-800 mt-0.5 leading-tight">{item.title}</p>
              <div className="mt-0.5">{typeof item.sub === 'string' ? <p className="text-[10px] text-slate-500">{item.sub}</p> : item.sub}</div>
            </div>
          ))}
        </div>
        {/* Row 2 */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-slate-50 rounded-xl p-2.5">
            <p className="text-[10px] text-slate-500 font-semibold mb-0.5">📍 Location</p>
            <p className="text-xs font-medium text-slate-800 leading-tight">House #45, Korangi #4, Karachi, 74900</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-2.5">
            <p className="text-[10px] text-slate-500 font-semibold mb-0.5">🕐 Time Slot</p>
            <p className="text-xs font-medium text-slate-800">10:00 AM – 12:00 PM</p>
            <p className="text-[10px] text-slate-500">Today, 14 July 2025</p>
          </div>
        </div>
        {/* Row 3 - Payment */}
        <div className="bg-slate-50 rounded-xl p-2.5 mb-3">
          <p className="text-[10px] text-slate-500 font-semibold mb-0.5">💳 Payment Method</p>
          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-semibold">Cash on Delivery (COD)</span>
        </div>
        {/* Driver row */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow">M</div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-800 text-sm">Muhammad Imran</p>
              <p className="text-xs text-slate-500">Your Driver · <span className="text-yellow-500">★</span> 4.8 (256 reviews)</p>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-lg shadow-sm">📞</button>
              <button className="px-3 py-1.5 bg-blue-600 text-white rounded-xl text-xs font-semibold">Contact</button>
            </div>
          </div>
        </div>
        {/* Safety promise */}
        <div className="mb-2">
          <p className="text-xs text-blue-600 font-medium">🛡️ AquaLink Safety Promise — Your water is safe, sealed & quality-checked. <span className="underline">Learn More</span></p>
        </div>
        {/* Complaint */}
        <button className="w-full flex items-center justify-between p-3 border border-slate-200 rounded-xl hover:bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎧</span>
            <div className="text-left">
              <p className="text-sm font-semibold text-slate-800">Enquiry / Complaint</p>
              <p className="text-xs text-slate-500">Facing an issue? Report here and we'll assist you.</p>
            </div>
          </div>
          <span className="text-slate-400">›</span>
        </button>
        {/* Bottom strip */}
        <div className="mt-3 bg-green-50 rounded-xl p-2.5 text-center">
          <p className="text-xs text-green-700 font-semibold">✅ 100% Pure Water · On-Time Delivery · Safe & Secure</p>
        </div>
      </div>
    </div>
  )
}
