import { useState, useEffect, useRef } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'
import BottomNavBar from '../components/shared/BottomNavBar'

interface MyImpactScreenProps {
  onBack: () => void
}

const badges = [
  { name: 'Reusable Bottle Champion', icon: '♻️', earnedOn: '05 Jun 2025' },
  { name: 'Off-Peak Delivery Hero', icon: '🌙', earnedOn: '28 May 2025' },
  { name: 'Water Saver Pro', icon: '💧', earnedOn: '15 Apr 2025' },
  { name: 'Loyal AquaLink Member', icon: '⭐', earnedOn: '10 Mar 2025' },
  { name: 'Community Advocate', icon: '🤝', earnedOn: '01 Feb 2025' },
]

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const frame = () => {
      const elapsed = Date.now() - start
      const pct = Math.min(1, elapsed / duration)
      setValue(Math.round(target * pct))
      if (pct < 1) requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  }, [target, duration])
  return value
}

export default function MyImpactScreen({ onBack }: MyImpactScreenProps) {
  const [barAnimated, setBarAnimated] = useState(false)
  const badgeRef = useRef<HTMLDivElement>(null)
  const co2 = useCountUp(12)
  const plastic = useCountUp(45)
  const deliveries = useCountUp(18)

  useEffect(() => { setTimeout(() => setBarAnimated(true), 400) }, [])

  return (
    <div className="min-h-screen bg-slate-50 pb-28">
      {/* Header */}
      <div className="bg-slate-900 px-4 pt-3 pb-5">
        <div className="flex items-center justify-between mb-3">
          <AquaLinkLogo size="sm" variant="light" />
          <div className="flex items-center gap-2">
            <span className="text-xl">🔔</span>
            <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">A</div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={onBack} className="text-white text-xl">←</button>
            <div>
              <h1 className="text-white font-bold text-base">My Impact</h1>
              <p className="text-slate-400 text-xs">Your choices make a difference!</p>
            </div>
          </div>
          <span className="bg-green-900/50 border border-green-700 text-green-400 text-xs px-2.5 py-1 rounded-full font-semibold">
            You're making waves! 🌍
          </span>
        </div>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Eco-score hero */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 border border-green-200 rounded-2xl p-4">
          <div className="flex items-stretch gap-3">
            {/* Animated plant */}
            <div className="flex-shrink-0 w-16 flex items-center justify-center">
              <svg viewBox="0 0 60 60" className="w-14 h-14" style={{ animation: 'scale-in 0.8s ease-out' }}>
                <circle cx="30" cy="30" r="28" fill="#d1fae5" />
                <circle cx="30" cy="30" r="20" fill="#a7f3d0" />
                <circle cx="30" cy="30" r="12" fill="#6ee7b7" />
                <text x="30" y="35" textAnchor="middle" fontSize="14">🌱</text>
              </svg>
            </div>
            {/* Score */}
            <div className="flex-1 text-center">
              <p className="text-xs font-semibold text-green-700 mb-0.5">Eco-Score ⓘ</p>
              <p className="text-4xl font-bold text-green-700">850</p>
              <p className="text-xs text-green-600">Points 🍃</p>
              <span className="inline-flex items-center gap-1 bg-green-200 text-green-800 text-xs px-2.5 py-1 rounded-full font-semibold mt-1">🌱 Green Contributor</span>
            </div>
            {/* Progress */}
            <div className="flex-shrink-0 w-28 flex flex-col justify-between">
              <p className="text-[10px] text-green-700 font-medium leading-tight">You are in the top 15% of AquaLink users!</p>
              <div className="relative h-2 bg-green-200 rounded-full">
                <div className="absolute left-0 top-0 h-full bg-green-600 rounded-full transition-all duration-1000" style={{ width: barAnimated ? '85%' : '0%' }} />
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-yellow-400 rounded-full shadow border-2 border-white" style={{ left: '85%' }}>
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[8px]">⭐</span>
                </div>
              </div>
              <p className="text-[9px] text-green-700 font-medium">Next Milestone: 1000 pts</p>
              <button className="text-[9px] border border-green-600 text-green-700 rounded-lg px-1.5 py-0.5 font-semibold">🏆 Leaderboard</button>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-bold text-slate-800 text-sm">My Badges</h3>
            <div className="flex items-center gap-2">
              <button onClick={() => badgeRef.current?.scrollBy(-120, 0)} className="w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-xs shadow-sm">‹</button>
              <button onClick={() => badgeRef.current?.scrollBy(120, 0)} className="w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-xs shadow-sm">›</button>
              <button className="text-xs text-blue-600 font-semibold">View All ›</button>
            </div>
          </div>
          <div ref={badgeRef} className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {badges.map((b, i) => (
              <div key={i} className="flex-shrink-0 flex flex-col items-center gap-1.5 w-20">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg" style={{ background: 'linear-gradient(135deg, #6ee7b7, #3b82f6)', padding: 2 }}>
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-2xl">{b.icon}</div>
                </div>
                <p className="text-[10px] font-semibold text-slate-700 text-center leading-tight">{b.name}</p>
                <p className="text-[9px] text-slate-400">{b.earnedOn}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact numbers */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { icon: '🌳', value: co2, unit: 'kg', label: 'CO₂ Saved', sub: 'Like planting 1 tree', color: 'text-green-600' },
            { icon: '🍶', value: plastic, unit: '', label: 'Plastic Avoided', sub: 'Bottles saved', color: 'text-blue-600' },
            { icon: '🚛', value: deliveries, unit: '', label: 'Eco Deliveries', sub: 'Green choices', color: 'text-purple-600' },
          ].map(item => (
            <div key={item.label} className="bg-white rounded-2xl p-3 shadow-sm text-center">
              <span className="text-2xl">{item.icon}</span>
              <p className={`text-xl font-bold ${item.color}`}>{item.value}{item.unit}</p>
              <p className="text-[10px] font-semibold text-slate-700 leading-tight">{item.label}</p>
              <p className="text-[9px] text-slate-400 leading-tight mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* Eco journey + tips */}
        <div className="grid grid-cols-2 gap-3">
          {/* Journey */}
          <div className="bg-white rounded-2xl p-3 shadow-sm">
            <p className="text-xs text-slate-500 mb-2 leading-tight">You're just 150 points away from your next milestone!</p>
            <div className="flex flex-col items-center gap-1.5 mb-3">
              <svg viewBox="0 0 50 58" className="w-12">
                <polygon points="25,2 48,15 48,43 25,56 2,43 2,15" fill="url(#hexGrad)" />
                <defs><linearGradient id="hexGrad" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fbbf24" /><stop offset="1" stopColor="#16a34a" /></linearGradient></defs>
                <text x="25" y="32" textAnchor="middle" fontSize="9" fontWeight="bold" fill="white">LVL 3</text>
              </svg>
              <p className="text-xs font-bold text-slate-700">Green Contributor</p>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 mb-1">
              <span>850 pts</span><span>1000 pts</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full">
              <div className="h-full bg-green-500 rounded-full transition-all duration-1000" style={{ width: barAnimated ? '85%' : '0%' }} />
            </div>
          </div>
          {/* Tips */}
          <div className="bg-white rounded-2xl p-3 shadow-sm">
            <div className="flex items-center gap-1.5 mb-2">
              <span>💡</span>
              <span className="font-bold text-slate-800 text-xs">Eco Tips for You</span>
            </div>
            <div className="flex flex-col gap-2">
              {[
                { icon: '🔄', tip: 'Choose off-peak delivery times' },
                { icon: '♻️', tip: 'Use reusable bottles' },
                { icon: '📱', tip: 'Go digital for billing' },
              ].map((t, i) => (
                <button key={i} className="flex items-center gap-2 text-left hover:bg-slate-50 rounded-lg p-1 group">
                  <span className="text-base">{t.icon}</span>
                  <span className="text-[10px] text-slate-600 flex-1 leading-tight">{t.tip}</span>
                  <span className="text-slate-300 group-hover:text-slate-500">›</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Rewards CTA */}
        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 text-center">
          <p className="text-sm text-slate-700 mb-3">🎁 Keep making a difference! More points, more rewards. A better tomorrow starts with you.</p>
          <button className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold rounded-full text-sm hover:shadow-lg transition-shadow">
            🎁 Explore Rewards ›
          </button>
        </div>
      </div>

      <BottomNavBar activeTab="profile" />
    </div>
  )
}
