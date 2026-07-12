import AquaLinkLogo from '../components/shared/AquaLinkLogo'

interface TeamsScreenProps {
  onBack?: () => void
}

const supervisor = {
  name: 'Dr. Muhammad Farrukh Shahid',
  role: 'AI Consultant & Project Technical Advisor',
  department: 'Project Supervisor',
  photo: '/team/farrukh.png',
  badge: '🎓',
  gradient: 'from-amber-500 to-orange-600',
  ring: 'ring-amber-400',
  tagline: 'AI Consultant driving smart water innovation',
}

const members = [
  {
    name: 'Syed Muhammad Rayyan',
    role: 'Team Member',
    photo: '/team/rayyan.png',
    badge: '💻',
    gradient: 'from-blue-600 to-cyan-500',
    ring: 'ring-blue-400',
    tagline: 'Backend & Systems Engineer',
  },
  {
    name: 'Syed Ali Haider Baqri',
    role: 'Team Member',
    photo: '/team/ali.png',
    badge: '🔧',
    gradient: 'from-violet-600 to-purple-500',
    ring: 'ring-violet-400',
    tagline: 'Hardware & IoT Specialist',
  },
  {
    name: 'Muhammad Zohib',
    role: 'Team Member',
    photo: '/team/zohib.png',
    badge: '📱',
    gradient: 'from-emerald-600 to-teal-500',
    ring: 'ring-emerald-400',
    tagline: 'UI/UX & Mobile Developer',
  },
]

export default function TeamsScreen({ onBack }: TeamsScreenProps) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col pb-10">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800">
        {/* Decorative blobs */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative z-10 px-5 pt-8 pb-8">
          {onBack && (
            <button
              onClick={onBack}
              className="mb-4 flex items-center gap-1.5 text-blue-300 text-sm font-medium hover:text-white transition-colors"
            >
              ← Back
            </button>
          )}
          <div className="flex items-center justify-between mb-4">
            <AquaLinkLogo size="md" variant="light" />
            <span className="text-blue-200 text-xs bg-white/10 rounded-full px-2.5 py-1">v2.9</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">👥</span>
            <h1 className="text-white text-2xl font-bold">Meet the Team</h1>
          </div>
          <p className="text-blue-200 text-sm leading-relaxed">
            The brilliant minds behind AquaLink — Pakistan's AI-enabled smart water quality ecosystem.
          </p>
          {/* AI chip */}
          <div className="mt-3 inline-flex items-center gap-1.5 bg-violet-600/30 border border-violet-400/40 rounded-full px-3 py-1">
            <span className="text-sm">🧠</span>
            <span className="text-violet-200 text-xs font-semibold">AI-Enabled Sensor Water Quality</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 px-4 pt-6">
        {/* Supervisor Card */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          <div className={`absolute inset-0 bg-gradient-to-br ${supervisor.gradient} opacity-90`} />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xNSkiLz48L2c+PC9zdmc+')] opacity-40" />
          <div className="relative z-10 flex flex-col items-center gap-4 p-6">
            <div className={`relative w-28 h-28 rounded-full ring-4 ${supervisor.ring} shadow-xl overflow-hidden`}>
              <img
                src={supervisor.photo}
                alt={supervisor.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(supervisor.name)}&size=200&background=f59e0b&color=fff&bold=true`
                }}
              />
              <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white flex items-center justify-center text-base shadow">
                {supervisor.badge}
              </div>
            </div>
            <div className="text-center">
              <span className="inline-block bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2">
                {supervisor.department}
              </span>
              <h2 className="text-white text-xl font-bold">{supervisor.name}</h2>
              <p className="text-white/80 text-sm font-medium mt-0.5">{supervisor.role}</p>
              <p className="text-white/60 text-xs mt-1 italic">"{supervisor.tagline}"</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-slate-700" />
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest">Core Team</span>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        {/* Team Members */}
        <div className="flex flex-col gap-4">
          {members.map((member) => (
            <div key={member.name} className="relative overflow-hidden rounded-2xl shadow-xl">
              <div className={`absolute inset-0 bg-gradient-to-r ${member.gradient} opacity-10`} />
              <div className="relative z-10 flex items-center gap-4 p-4 bg-slate-800 rounded-2xl border border-slate-700">
                {/* Photo */}
                <div className={`relative w-20 h-20 rounded-2xl ring-2 ${member.ring} shadow-lg overflow-hidden flex-shrink-0`}>
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&size=200&background=334155&color=fff&bold=true`
                    }}
                  />
                  <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-sm shadow">
                    {member.badge}
                  </div>
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-sm leading-tight">{member.name}</h3>
                  <p className={`text-xs font-semibold mt-0.5 bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent`}>
                    {member.role}
                  </p>
                  <p className="text-slate-400 text-[11px] mt-1">{member.tagline}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-2 rounded-2xl bg-slate-800 border border-slate-700 p-4 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">💧</span>
            <span className="text-white font-bold text-sm">AquaLink</span>
            <span className="text-slate-400 text-xs">· FYP Project 2025-26</span>
          </div>
          <p className="text-slate-400 text-[11px] text-center">
            - AI-Enabled Sensor Based Water Quality System
          </p>
        </div>
      </div>
    </div>
  )
}
