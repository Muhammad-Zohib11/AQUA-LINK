import { useState } from 'react'
import AquaScoreBadge from './AquaScoreBadge'
import MetricBar from './MetricBar'
import PHGauge from './PHGauge'

export interface Vendor {
  id: number
  name: string
  verified: boolean
  rating: number
  reviews: number
  aquaScore: number
  status: 'GOOD' | 'MODERATE' | 'ALERT'
  price: number
  distance: number
  tds: number
  ph: number
  turbidity: number
  lastTested: string
}

interface VendorCardProps {
  vendor: Vendor
  onViewDetails?: (id: number) => void
  highlight?: boolean
  alertDismissed?: boolean
}

const statusColors = {
  GOOD: 'bg-green-100 text-green-700',
  MODERATE: 'bg-yellow-100 text-yellow-700',
  ALERT: 'bg-red-100 text-red-700',
}

const borderColors = {
  GOOD: 'border-green-200',
  MODERATE: 'border-yellow-200',
  ALERT: 'border-red-300',
}

const avatarColors = ['bg-blue-500', 'bg-cyan-500', 'bg-indigo-500', 'bg-sky-500']

export default function VendorCard({ vendor, onViewDetails, highlight, alertDismissed }: VendorCardProps) {
  const [liked, setLiked] = useState(false)
  const isAlert = vendor.status === 'ALERT'

  return (
    <div className={`bg-white rounded-2xl border-2 ${borderColors[vendor.status]} shadow-sm overflow-hidden ${isAlert ? 'relative' : ''} ${highlight ? 'ring-2 ring-blue-500' : ''}`}>
      {isAlert && !alertDismissed && (
        <div className="bg-red-50 px-3 py-1.5 flex items-center gap-1.5 border-b border-red-100">
          <span className="text-red-600 text-xs font-semibold animate-pulse">⬇ Score dropped!</span>
          <span className="text-xs text-red-500">Quality alert active</span>
        </div>
      )}
      <div className="p-3">
        <div className="flex items-start gap-3">
          <div className={`w-11 h-11 rounded-full ${avatarColors[vendor.id % 4]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
            {vendor.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 mb-0.5">
              <span className="font-bold text-slate-800 text-sm truncate">{vendor.name}</span>
              {vendor.verified && <span className="text-blue-500 text-xs">✓</span>}
            </div>
            <div className="flex items-center gap-1 mb-1.5">
              <span className="text-yellow-500 text-xs">★</span>
              <span className="text-xs font-medium text-slate-700">{vendor.rating}</span>
              <span className="text-xs text-slate-400">({vendor.reviews})</span>
            </div>
            <div className="flex flex-wrap gap-1">
              <AquaScoreBadge score={vendor.aquaScore} size="sm" />
              <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-semibold ${statusColors[vendor.status]}`}>
                {vendor.status}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="text-xs bg-slate-100 text-slate-600 rounded-full px-2 py-0.5 font-medium">{vendor.distance}km</span>
            <button onClick={() => setLiked(!liked)} className={`text-lg ${liked ? 'text-red-500' : 'text-slate-300'}`}>♥</button>
            <span className="text-xs font-bold text-blue-700">Rs.{vendor.price}</span>
            <span className="text-[10px] text-slate-400">/20L</span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 items-end">
          <MetricBar label="TDS" value={vendor.tds} unit="ppm" min={0} max={500} colorScheme="green" />
          <div className="flex flex-col items-center">
            <PHGauge value={vendor.ph} size={56} />
          </div>
          <MetricBar label="Turbidity" value={vendor.turbidity} unit="NTU" min={0} max={5} colorScheme="blue" />
        </div>

        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] text-slate-400 flex items-center gap-1">
            📅 Last Tested: {vendor.lastTested}
          </span>
          <button onClick={() => onViewDetails?.(vendor.id)} className="text-xs text-blue-600 font-semibold hover:underline">
            View Details →
          </button>
        </div>
      </div>
    </div>
  )
}
