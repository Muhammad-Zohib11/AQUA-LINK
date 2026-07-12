import { useState, useEffect } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'
import BottomNavBar from '../components/shared/BottomNavBar'
import AquaScoreBadge from '../components/shared/AquaScoreBadge'
import EmergencyAlertModal from '../components/shared/EmergencyAlertModal'

interface VendorListWithAlertScreenProps {
  onNavigate: (screen: any) => void
}

const trendingVendors = [
  { name: 'PureDrop Water', aquaScore: 92, img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=120&h=90&fit=crop&auto=format' },
  { name: 'Aqua Fresh', aquaScore: 88, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=120&h=90&fit=crop&auto=format' },
  { name: 'ABC Water', aquaScore: 86, img: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=120&h=90&fit=crop&auto=format' },
]

const mapPins = [
  { x: '25%', y: '35%', color: 'bg-green-500' },
  { x: '55%', y: '55%', color: 'bg-red-500' },
  { x: '70%', y: '30%', color: 'bg-green-400' },
  { x: '40%', y: '65%', color: 'bg-blue-500' },
]

type AlertState = { isVisible: boolean; vendorName: string; aquaScore: number; threshold: number }

interface VendorRow {
  name: string
  aquaScore: number
  status: 'GOOD' | 'ALERT'
  tds: number
  ph: number
  turbidity: number
  testedDate: string
  price: number
  borderClass: string
}

const vendorRows: VendorRow[] = [
  { name: 'PureDrop Water', aquaScore: 92, status: 'GOOD', tds: 145, ph: 7.3, turbidity: 0.4, testedDate: '12 Jul 2025', price: 35, borderClass: 'border-green-300' },
  { name: 'ABC Water', aquaScore: 68, status: 'ALERT', tds: 210, ph: 6.8, turbidity: 1.2, testedDate: '12 Jul 2025', price: 32, borderClass: 'border-red-400' },
  { name: 'Aqua Nova', aquaScore: 85, status: 'GOOD', tds: 160, ph: 7.1, turbidity: 0.6, testedDate: '12 Jul 2025', price: 34, borderClass: 'border-green-300' },
]

export default function VendorListWithAlertScreen({ onNavigate }: VendorListWithAlertScreenProps) {
  const [showBanner, setShowBanner] = useState(false)
  const [alert, setAlert] = useState<AlertState | null>(null)
  const [dismissed, setDismissed] = useState(false)
  const [filterSafe, setFilterSafe] = useState(false)
  const [highlightPure, setHighlightPure] = useState(false)
  const [activeFilter, setActiveFilter] = useState('closest')

  useEffect(() => {
    // Simulate WebSocket quality drop event on mount
    const t1 = setTimeout(() => setShowBanner(true), 800)
    const t2 = setTimeout(() => setAlert({ isVisible: true, vendorName: 'ABC Water', aquaScore: 68, threshold: 70 }), 2300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const handleViewAlternatives = () => {
    setAlert(null)
    setFilterSafe(true)
    setHighlightPure(true)
    setShowBanner(false)
  }

  const handleDismiss = () => {
    setAlert(null)
    setDismissed(true)
  }

  const displayedVendors = filterSafe ? vendorRows.filter(v => v.aquaScore >= 80) : vendorRows

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Notification banner */}
      {showBanner && !alert?.isVisible && (
        <div className="fixed top-9 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 px-3 pt-1">
          <div className="bg-white border border-red-200 rounded-2xl shadow-xl p-3 flex items-start gap-3 animate-slide-down">
            <span className="text-xl">⚠️</span>
            <div className="flex-1">
              <p className="font-bold text-slate-800 text-xs">AquaLink Emergency Alert</p>
              <p className="text-xs text-slate-500">Water quality issue detected! Tap to view details.</p>
            </div>
            <button onClick={() => setShowBanner(false)} className="text-slate-400 text-xs">✕</button>
          </div>
        </div>
      )}

      {/* Emergency modal */}
      {alert?.isVisible && (
        <EmergencyAlertModal
          vendorName={alert.vendorName}
          aquaScore={alert.aquaScore}
          onViewAlternatives={handleViewAlternatives}
          onDismiss={handleDismiss}
        />
      )}

      {/* Top bar */}
      <div className="sticky top-9 z-30 bg-white border-b border-slate-100 shadow-sm px-4 py-3">
        <div className="flex items-center justify-between">
          <AquaLinkLogo size="sm" variant="dark" />
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 text-sm font-semibold text-slate-700">
              📍 Korangi, Karachi <span className="text-slate-400">▾</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative"><span className="text-xl">🔔</span><span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 text-white text-[8px] rounded-full flex items-center justify-center font-bold">3</span></div>
            <button className="text-xl">☰</button>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Trending row */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-800 text-sm">🔥 Trending Vendors</h3>
            <button className="text-xs text-blue-600 font-semibold">View All</button>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4">
            {trendingVendors.map(v => (
              <div key={v.name} className="relative flex-shrink-0 w-28 h-20 rounded-xl overflow-hidden shadow">
                <img src={v.img} alt={v.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-1.5 left-1.5 right-1.5">
                  <p className="text-white font-bold text-[10px] leading-tight">{v.name}</p>
                  <AquaScoreBadge score={v.aquaScore} size="sm" showLabel={false} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map strip */}
        <div className="relative h-36 bg-slate-200 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-blue-100" />
          <svg className="absolute inset-0 w-full h-full opacity-20">
            {[[0, 50, 430, 50], [0, 100, 430, 100], [80, 0, 80, 150], [200, 0, 200, 150], [330, 0, 330, 150]].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#475569" strokeWidth="1" />
            ))}
          </svg>
          {mapPins.map((pin, i) => (
            <div key={i} className={`absolute w-3.5 h-3.5 rounded-full ${pin.color} border-2 border-white shadow-lg`} style={{ left: pin.x, top: pin.y }} />
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4">
          {['Closest', 'Lowest Price', 'Highest Quality', 'Fastest Delivery', 'Best Reviews'].map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f.toLowerCase())}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                activeFilter === f.toLowerCase() ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Filter indicator */}
        {filterSafe && (
          <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">
            <p className="text-xs text-blue-700 font-semibold">Showing safe vendors only (AquaScore ≥ 80)</p>
            <button onClick={() => { setFilterSafe(false); setHighlightPure(false) }} className="text-xs text-blue-500 underline">Clear</button>
          </div>
        )}

        {/* Vendor list */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800 text-sm">Nearby Vendors</h3>
            <span className="text-xs text-slate-400">Sort by: Closest ▾</span>
          </div>
          <div className="flex flex-col gap-3">
            {displayedVendors.map(v => (
              <div
                key={v.name}
                className={`bg-white rounded-2xl border-2 ${v.borderClass} shadow-sm overflow-hidden ${
                  v.status === 'ALERT' && !dismissed ? 'animate-pulse' : ''
                } ${highlightPure && v.name === 'PureDrop Water' ? 'ring-2 ring-blue-500' : ''}`}
              >
                {v.status === 'ALERT' && !dismissed && (
                  <div className="bg-red-50 px-3 py-1.5 border-b border-red-100 flex items-center gap-2">
                    <span className="text-red-600 text-xs font-bold">⬇ Score dropped!</span>
                    <div className="relative inline-flex">
                      <AquaScoreBadge score={v.aquaScore} size="sm" />
                      <span className="absolute inset-0 rounded-full border-2 border-red-500 animate-ping opacity-75" />
                    </div>
                  </div>
                )}
                {highlightPure && v.name === 'PureDrop Water' && (
                  <div className="bg-blue-50 px-3 py-1.5 border-b border-blue-100">
                    <p className="text-xs text-blue-700 font-semibold">⭐ Recommended Alternative</p>
                  </div>
                )}
                <div className="p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{v.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <AquaScoreBadge score={v.aquaScore} size="sm" />
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${v.status === 'GOOD' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{v.status}</span>
                      </div>
                    </div>
                    <span className="font-bold text-blue-700 text-sm">Rs. {v.price}/20L</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs text-slate-600 bg-slate-50 rounded-xl p-2.5 mb-2">
                    <div><span className="text-slate-400">TDS</span> <span className="font-bold text-slate-800 block">{v.tds} ppm</span></div>
                    <div><span className="text-slate-400">pH</span> <span className="font-bold text-slate-800 block">{v.ph}</span></div>
                    <div><span className="text-slate-400">Turbidity</span> <span className="font-bold text-slate-800 block">{v.turbidity} NTU</span></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">📅 Tested: {v.testedDate}</span>
                    <button className={`px-3 py-1.5 rounded-lg text-xs font-bold text-white ${v.status === 'GOOD' ? 'bg-blue-600' : 'bg-red-400'}`}>
                      {v.status === 'GOOD' ? 'Order Now' : '⚠ Order (Alert)'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNavBar activeTab="home" onNavigate={onNavigate} />
    </div>
  )
}
