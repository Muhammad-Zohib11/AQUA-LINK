import { useState, useRef } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'
import BottomNavBar from '../components/shared/BottomNavBar'
import VendorCard, { type Vendor } from '../components/shared/VendorCard'
import AquaScoreBadge from '../components/shared/AquaScoreBadge'
import LoadingSkeleton from '../components/shared/LoadingSkeleton'

type SortFilter = 'closest' | 'lowest_price' | 'highest_quality' | 'fastest_delivery' | 'best_reviews'

const allVendors: Vendor[] = [
  { id: 1, name: 'PureDrop Water', verified: true, rating: 4.8, reviews: 312, aquaScore: 92, status: 'GOOD', price: 18, distance: 1.2, tds: 145, ph: 7.3, turbidity: 0.4, lastTested: '2025-07-12' },
  { id: 2, name: 'H2O Fresh', verified: true, rating: 4.6, reviews: 198, aquaScore: 78, status: 'MODERATE', price: 16, distance: 2.5, tds: 210, ph: 6.8, turbidity: 1.2, lastTested: '2025-07-11' },
  { id: 3, name: 'Crystal Springs', verified: true, rating: 3.9, reviews: 86, aquaScore: 42, status: 'ALERT', price: 14, distance: 3.7, tds: 320, ph: 8.2, turbidity: 2.1, lastTested: '2025-07-10' },
]

const trendingVendors = [
  { name: 'PureDrop Water', aquaScore: 94, rating: 4.8, img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=160&h=120&fit=crop&auto=format' },
  { name: 'H2O Fresh', aquaScore: 91, rating: 4.6, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=160&h=120&fit=crop&auto=format' },
  { name: 'Al-Noor Water', aquaScore: 88, rating: 4.5, img: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=160&h=120&fit=crop&auto=format' },
  { name: 'Crystal Springs', aquaScore: 76, rating: 4.1, img: 'https://images.unsplash.com/photo-1543162513-a6dfaa6d6f07?w=160&h=120&fit=crop&auto=format' },
]

const filterPills: { id: SortFilter; label: string; icon: string }[] = [
  { id: 'closest', label: 'Closest', icon: '📍' },
  { id: 'lowest_price', label: 'Lowest Price', icon: '💎' },
  { id: 'highest_quality', label: 'Highest Quality', icon: '🛡️' },
  { id: 'fastest_delivery', label: 'Fastest Delivery', icon: '⚡' },
  { id: 'best_reviews', label: 'Best Reviews', icon: '⭐' },
]

function sortVendors(vendors: Vendor[], filter: SortFilter): Vendor[] {
  return [...vendors].sort((a, b) => {
    switch (filter) {
      case 'closest': return a.distance - b.distance
      case 'lowest_price': return a.price - b.price
      case 'highest_quality': return b.aquaScore - a.aquaScore
      case 'best_reviews': return b.rating - a.rating
      default: return a.distance - b.distance
    }
  })
}

interface CustomerHomeScreenProps {
  onNavigate: (screen: any) => void
}

const mapPins = [
  { x: '32%', y: '40%', color: 'bg-green-500', label: 'Korangi' },
  { x: '58%', y: '55%', color: 'bg-yellow-400', label: 'Landhi' },
  { x: '70%', y: '30%', color: 'bg-red-500', label: 'Shah Faisal' },
  { x: '20%', y: '65%', color: 'bg-blue-500', label: '📍 You' },
  { x: '48%', y: '72%', color: 'bg-green-400', label: '' },
]

export default function CustomerHomeScreen({ onNavigate }: CustomerHomeScreenProps) {
  const [activeFilter, setActiveFilter] = useState<SortFilter>('closest')
  const [isLoading] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const sorted = sortVendors(allVendors, activeFilter)

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Fixed navbar */}
      <div className="sticky top-9 z-30 bg-white border-b border-slate-100 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <button className="w-8 h-8 flex flex-col gap-1.5 items-center justify-center">
            <span className="w-5 h-0.5 bg-slate-700 rounded" />
            <span className="w-5 h-0.5 bg-slate-700 rounded" />
            <span className="w-5 h-0.5 bg-slate-700 rounded" />
          </button>
          <AquaLinkLogo size="sm" variant="dark" />
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="text-xl">🔔</span>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
            </div>
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold">A</div>
          </div>
        </div>
        {/* Location row */}
        <div className="flex items-center justify-between px-4 pb-2">
          <button className="flex items-center gap-1 text-sm font-semibold text-slate-800">
            📍 Korangi, Karachi <span className="text-slate-400">▾</span>
            <span className="ml-1 text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-full">74900</span>
          </button>
          <div className="flex items-center gap-0.5 bg-slate-100 rounded-full p-0.5">
            <span className="px-2.5 py-0.5 bg-white rounded-full text-xs font-semibold text-blue-600 shadow-sm">EN</span>
            <span className="px-2.5 py-0.5 text-xs text-slate-400 font-medium">اردو</span>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-5">
        {/* Trending carousel */}
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="font-bold text-slate-800 text-sm">🔥 Trending Vendors</h2>
            <button className="text-xs text-blue-600 font-semibold">View All ›</button>
          </div>
          <div ref={carouselRef} className="flex gap-3 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {trendingVendors.map((v) => (
              <div key={v.name} className="relative flex-shrink-0 w-36 h-28 rounded-2xl overflow-hidden shadow-md">
                <img src={v.img} alt={v.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-white font-bold text-xs leading-tight mb-1">{v.name}</p>
                  <div className="flex items-center justify-between">
                    <AquaScoreBadge score={v.aquaScore} size="sm" showLabel={false} />
                    <span className="text-yellow-400 text-xs">★{v.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4">
          {filterPills.map(pill => (
            <button
              key={pill.id}
              onClick={() => setActiveFilter(pill.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                activeFilter === pill.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}
            >
              {pill.icon} {pill.label}
            </button>
          ))}
        </div>

        {/* Embedded map */}
        <div className="relative h-48 bg-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1569336415962-a4bd9f69c8f9?w=430&h=200&fit=crop&auto=format')] bg-cover bg-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-sky-100/60 to-blue-200/60" />
          {/* SVG grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            {[30, 60, 90, 120, 150].map(y => <line key={y} x1="0" y1={y} x2="430" y2={y} stroke="#475569" strokeWidth="1" />)}
            {[60, 120, 180, 240, 300, 360].map(x => <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#475569" strokeWidth="1" />)}
          </svg>
          {/* Area labels */}
          <div className="absolute top-3 left-4 text-[10px] font-bold text-slate-600">Korangi</div>
          <div className="absolute top-3 right-4 text-[10px] font-bold text-slate-600">Landhi</div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-600">Shah Faisal Colony</div>
          {/* Pins */}
          {mapPins.map((pin, i) => (
            <div key={i} className="absolute flex flex-col items-center gap-0.5" style={{ left: pin.x, top: pin.y }}>
              <div className={`w-3.5 h-3.5 rounded-full ${pin.color} border-2 border-white shadow-lg`} />
              {pin.label && <span className="text-[8px] font-bold text-slate-700 bg-white/80 px-1 rounded">{pin.label}</span>}
            </div>
          ))}
          {/* Floating controls */}
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            <button className="w-7 h-7 bg-white rounded-lg shadow flex items-center justify-center text-xs">⊕</button>
            <button className="w-7 h-7 bg-white rounded-lg shadow flex items-center justify-center text-xs">⊟</button>
          </div>
        </div>

        {/* Vendor list */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-slate-800 text-sm">Nearby Water Vendors</h2>
            <span className="text-xs text-slate-400">Updated just now 🔄</span>
          </div>
          <div className="flex flex-col gap-3">
            {isLoading ? (
              [1, 2, 3].map(i => <LoadingSkeleton key={i} height="160px" borderRadius="16px" />)
            ) : (
              sorted.map(v => (
                <VendorCard key={v.id} vendor={v} onViewDetails={() => onNavigate('vendor-detail')} />
              ))
            )}
          </div>
        </div>
      </div>

      <BottomNavBar activeTab="home" onNavigate={onNavigate} />
    </div>
  )
}
