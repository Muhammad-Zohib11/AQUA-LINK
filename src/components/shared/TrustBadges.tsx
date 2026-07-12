interface Badge {
  icon: string
  title: string
  description: string
}

interface TrustBadgesProps {
  badges: Badge[]
}

export default function TrustBadges({ badges }: TrustBadgesProps) {
  return (
    <div className="grid grid-cols-3 gap-0 bg-slate-50 border-t border-slate-100">
      {badges.map((b, i) => (
        <div key={i} className={`flex flex-col items-center text-center p-3 gap-1 ${i < badges.length - 1 ? 'border-r border-slate-200' : ''}`}>
          <span className="text-xl">{b.icon}</span>
          <span className="text-xs font-bold text-slate-700">{b.title}</span>
          <span className="text-[10px] text-slate-500 leading-tight">{b.description}</span>
        </div>
      ))}
    </div>
  )
}
