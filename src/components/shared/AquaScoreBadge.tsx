interface AquaScoreBadgeProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

export default function AquaScoreBadge({ score, size = 'md', showLabel = true }: AquaScoreBadgeProps) {
  const color =
    score >= 90 ? 'bg-green-100 text-green-700 border-green-200' :
    score >= 75 ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
    score >= 60 ? 'bg-orange-100 text-orange-700 border-orange-200' :
    'bg-red-100 text-red-700 border-red-200'

  const padding = size === 'sm' ? 'px-1.5 py-0.5 text-xs' : size === 'lg' ? 'px-3 py-1.5 text-sm' : 'px-2 py-1 text-xs'

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border font-semibold ${color} ${padding}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {showLabel ? `AquaScore ${score}/100` : score}
    </span>
  )
}
