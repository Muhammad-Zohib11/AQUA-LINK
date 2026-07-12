interface MetricBarProps {
  label: string
  value: number
  unit: string
  min: number
  max: number
  colorScheme?: 'green' | 'blue' | 'red' | 'amber'
}

export default function MetricBar({ label, value, unit, min, max, colorScheme = 'blue' }: MetricBarProps) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  const barColor = colorScheme === 'green' ? 'bg-green-500' : colorScheme === 'red' ? 'bg-red-500' : colorScheme === 'amber' ? 'bg-amber-500' : 'bg-blue-500'

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="text-xs text-slate-500 font-medium">{label}</span>
        <span className="text-xs font-bold text-slate-700">{value} <span className="font-normal text-slate-400">{unit}</span></span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${barColor} transition-all duration-700`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
