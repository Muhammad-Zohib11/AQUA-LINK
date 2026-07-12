interface AquaLinkLogoProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'light' | 'dark'
}

export default function AquaLinkLogo({ size = 'md', variant = 'light' }: AquaLinkLogoProps) {
  const sizes = { sm: { icon: 20, text: 'text-sm' }, md: { icon: 28, text: 'text-lg' }, lg: { icon: 40, text: 'text-2xl' } }
  const s = sizes[size]
  const textColor = variant === 'light' ? 'text-white' : 'text-blue-800'

  return (
    <div className="flex items-center gap-1.5">
      <svg width={s.icon} height={s.icon} viewBox="0 0 32 32" fill="none">
        <path d="M16 3C16 3 6 13 6 20a10 10 0 0020 0C26 13 16 3 16 3z" fill="url(#drop)" />
        <path d="M16 14c0 0-4 4-4 7a4 4 0 008 0c0-3-4-7-4-7z" fill="white" fillOpacity="0.4" />
        <defs>
          <linearGradient id="drop" x1="16" y1="3" x2="16" y2="31" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#1e40af" />
          </linearGradient>
        </defs>
      </svg>
      <span className={`font-bold tracking-tight ${s.text} ${textColor}`}>AquaLink</span>
    </div>
  )
}
