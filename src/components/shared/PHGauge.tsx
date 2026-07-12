interface PHGaugeProps {
  value: number
  size?: number
}

export default function PHGauge({ value, size = 60 }: PHGaugeProps) {
  const r = size / 2 - 6
  const cx = size / 2
  const cy = size / 2 + 4
  const circumference = Math.PI * r
  const pct = value / 14
  const dashOffset = circumference * (1 - pct)
  const angle = -180 + pct * 180
  const rad = (angle * Math.PI) / 180
  const nx = cx + r * Math.cos(rad)
  const ny = cy + r * Math.sin(rad)

  const color =
    value >= 6.5 && value <= 8.5 ? '#16a34a' :
    value < 5 || value > 9 ? '#dc2626' : '#d97706'

  return (
    <div className="flex flex-col items-center gap-0.5">
      <svg width={size} height={size / 2 + 8} viewBox={`0 0 ${size} ${size / 2 + 8}`}>
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round"
        />
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
        <circle cx={nx} cy={ny} r="4" fill={color} />
      </svg>
      <div className="flex flex-col items-center leading-none">
        <span className="text-xs font-bold text-slate-700">{value}</span>
        <span className="text-[9px] text-slate-400">pH</span>
      </div>
    </div>
  )
}
