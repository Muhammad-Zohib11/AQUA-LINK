import { useState, useEffect } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'
import AquaScoreBadge from '../components/shared/AquaScoreBadge'

interface VendorDetailScreenProps {
  onBack: () => void
  onCheckout: () => void
}

interface TelemetryData {
  flowRate: number
  tankLevel: number
  temperature: number
  qualityScore: number
}

const purificationStages = [
  { label: 'SEDIMENT FILTER', icon: '🪨' },
  { label: 'CARBON FILTER', icon: '⬛' },
  { label: 'RO MEMBRANE', icon: '💧' },
  { label: 'UV STERILIZER', icon: '☀️' },
  { label: 'MINERAL CARTRIDGE', icon: '💊' },
  { label: 'TASTE POLISHING', icon: '✨' },
  { label: 'REMINERALIZATION', icon: '🔬' },
]

const certificates = [
  { id: 'c1', issuer: 'Sindh Public Health Dept', validTill: '30 Jun 2026' },
  { id: 'c2', issuer: 'PCSIR Laboratory Karachi', validTill: '15 Aug 2026' },
  { id: 'c3', issuer: 'KWSB Water Quality Report', validTill: '01 Apr 2026' },
  { id: 'c4', issuer: 'EPA Compliance Certificate', validTill: '20 Dec 2025' },
  { id: 'c5', issuer: 'KM Water Safety', validTill: '10 Nov 2025' },
]

const plans = [
  { id: 'p1', label: '5 Bottles', desc: '19L Each', price: 450, per: 'month' },
  { id: 'p2', label: '10 Bottles', desc: '19L Each', price: 800, per: 'month' },
  { id: 'p3', label: '20 Liters', desc: '1 Bottle', price: 350, per: 'month' },
]

function QualityGauge({ value }: { value: number }) {
  const r = 28
  const cx = 36
  const cy = 36
  const circ = 2 * Math.PI * r
  const pct = value / 100
  const dash = circ * pct
  return (
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e2e8f0" strokeWidth="7" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#16a34a" strokeWidth="7"
        strokeDasharray={`${dash} ${circ}`} strokeDashoffset={circ * 0.25} strokeLinecap="round" />
      <text x={cx} y={cy + 2} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="bold" fill="#1e293b">{value}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize="8" fill="#94a3b8">/100</text>
    </svg>
  )
}

export default function VendorDetailScreen({ onBack, onCheckout }: VendorDetailScreenProps) {
  const [telemetry, setTelemetry] = useState<TelemetryData>({ flowRate: 356, tankLevel: 78, temperature: 22.4, qualityScore: 92 })
  const [selectedPlan, setSelectedPlan] = useState('p3')
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setTelemetry(t => ({
        flowRate: Math.round(t.flowRate + (Math.random() - 0.5) * 10),
        tankLevel: Math.min(100, Math.max(0, t.tankLevel + (Math.random() - 0.5) * 2)),
        temperature: +(t.temperature + (Math.random() - 0.5) * 0.5).toFixed(1),
        qualityScore: Math.min(100, Math.max(0, Math.round(t.qualityScore + (Math.random() - 0.5) * 2))),
      }))
    }, 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Top nav */}
      <div className="sticky top-9 z-30 bg-gradient-to-r from-blue-800 to-sky-700 px-4 py-3 flex items-center justify-between shadow-lg">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center text-white rounded-full hover:bg-white/10">←</button>
        <AquaLinkLogo size="sm" variant="light" />
        <div className="flex gap-2">
          <button className="text-white text-lg">🔗</button>
          <button onClick={() => setLiked(!liked)} className={`text-lg ${liked ? 'text-red-400' : 'text-white'}`}>♥</button>
        </div>
      </div>

      {/* Hero banner */}
      <div className="relative h-52 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=430&h=220&fit=crop&auto=format" alt="Water plant" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 p-4 flex flex-col justify-end">
          <div className="flex items-end gap-3">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg text-blue-700 font-bold text-lg">A</div>
            <div className="flex-1">
              <h1 className="text-white font-bold text-lg leading-tight">AQUA WATER PLANT</h1>
              <p className="text-blue-200 text-xs">📍 Korangi Industrial Area, Karachi</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className="text-yellow-400 text-xs font-semibold">★ 4.7 (256 Reviews)</span>
            <AquaScoreBadge score={92} size="sm" />
            <span className="bg-green-500/90 text-white text-xs px-2 py-0.5 rounded-full font-semibold">● GOOD Live Status</span>
            <span className="bg-blue-500/90 text-white text-xs px-2 py-0.5 rounded-full font-semibold">💧 100% Pure</span>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-5">
        {/* Telemetry */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase">Live Telemetry Dashboard</h2>
            <span className="flex items-center gap-1 text-xs text-green-600 font-semibold">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> LIVE
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {/* Flow Rate */}
            <div className="bg-slate-50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-lg">💨</span>
                <span className="text-xs font-semibold text-slate-500">Flow Rate</span>
              </div>
              <p className="text-xl font-bold text-slate-800">{telemetry.flowRate} <span className="text-xs font-normal text-slate-400">L/min</span></p>
              <div className="mt-1.5 h-1.5 bg-slate-200 rounded-full"><div className="h-full bg-green-500 rounded-full" style={{ width: `${Math.min(100, telemetry.flowRate / 5)}%` }} /></div>
              <span className="text-xs text-green-600 font-semibold mt-1 block">Normal</span>
            </div>
            {/* Tank Level */}
            <div className="bg-slate-50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-lg">🪣</span>
                <span className="text-xs font-semibold text-slate-500">Tank Level</span>
              </div>
              <p className="text-xl font-bold text-slate-800">{telemetry.tankLevel.toFixed(0)}<span className="text-xs font-normal text-slate-400">%</span></p>
              <div className="mt-1.5 h-1.5 bg-slate-200 rounded-full"><div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${telemetry.tankLevel}%` }} /></div>
              <span className="text-xs text-blue-600 font-semibold mt-1 block">Good</span>
            </div>
            {/* Temperature */}
            <div className="bg-slate-50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-lg">🌡️</span>
                <span className="text-xs font-semibold text-slate-500">Temperature</span>
              </div>
              <p className="text-xl font-bold text-slate-800">{telemetry.temperature}<span className="text-xs font-normal text-slate-400">°C</span></p>
              <div className="mt-1.5 h-1.5 bg-slate-200 rounded-full"><div className="h-full bg-amber-400 rounded-full" style={{ width: `${(telemetry.temperature / 40) * 100}%` }} /></div>
              <span className="text-xs text-amber-600 font-semibold mt-1 block">Optimal</span>
            </div>
            {/* Quality Score */}
            <div className="bg-slate-50 rounded-xl p-3 flex flex-col items-center">
              <span className="text-xs font-semibold text-slate-500 self-start mb-1">Quality Score</span>
              <QualityGauge value={telemetry.qualityScore} />
              <span className="text-xs text-green-600 font-semibold mt-1">Excellent</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-2">● Updates every 30 seconds</p>
        </div>

        {/* Purification process */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase mb-3">7 Stages of Ultra Purification</h2>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 pb-1">
            {purificationStages.map((stage, i) => (
              <div key={i} className="flex items-center flex-shrink-0">
                <div className="flex flex-col items-center gap-1.5 w-16">
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs shadow">
                    {i + 1}
                  </div>
                  <span className="text-xl">{stage.icon}</span>
                  <span className="text-[8px] text-slate-600 font-semibold text-center leading-tight">{stage.label}</span>
                </div>
                {i < purificationStages.length - 1 && <span className="text-slate-300 mx-1 mb-5">→</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase">Govt. Lab Certifications</h2>
            <button className="text-xs text-blue-600 font-semibold">View All ›</button>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {certificates.map(c => (
              <div key={c.id} className="flex-shrink-0 w-32 bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-xl mb-2">📜</div>
                <p className="text-xs font-semibold text-slate-700 leading-tight mb-1">{c.issuer}</p>
                <p className="text-[10px] text-slate-400">Valid till: {c.validTill}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Subscription plans */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase mb-3">Choose Your Subscription</h2>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {plans.map(plan => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all text-center ${
                  selectedPlan === plan.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                {selectedPlan === plan.id && <span className="text-blue-600 text-xs">✓</span>}
                <span className="text-xs font-bold text-slate-800">{plan.label}</span>
                <span className="text-[10px] text-slate-500">{plan.desc}</span>
                <span className="text-blue-700 font-bold text-xs">Rs. {plan.price}</span>
                <span className="text-[9px] text-slate-400">/{plan.per}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['Free Delivery', 'Flexible Billing', 'Pause Anytime', '24/7 Support'].map(feat => (
              <span key={feat} className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium border border-blue-100">✓ {feat}</span>
            ))}
          </div>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: '💧', title: '100% Pure Water' },
            { icon: '👨‍👩‍👧', title: 'Safe for Family' },
            { icon: '🚚', title: 'On-Time Delivery' },
            { icon: '🏆', title: 'Trusted by 5000+' },
          ].map(b => (
            <div key={b.title} className="bg-white rounded-xl p-3 flex items-center gap-2 shadow-sm border border-slate-100">
              <span className="text-2xl">{b.icon}</span>
              <span className="text-xs font-semibold text-slate-700">{b.title}</span>
            </div>
          ))}
        </div>

        <div className="text-center text-xs text-slate-400 pb-2">
          <p>www.aquawaterplant.pk · +92-21-3456789</p>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-slate-100 shadow-xl px-4 py-3 z-40">
        <button onClick={onCheckout} className="w-full py-4 rounded-2xl bg-blue-600 text-white font-bold text-base hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200">
          🛒 ORDER NOW
        </button>
      </div>
    </div>
  )
}
