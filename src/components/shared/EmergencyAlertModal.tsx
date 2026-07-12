interface EmergencyAlertModalProps {
  vendorName: string
  aquaScore: number
  onViewAlternatives: () => void
  onDismiss: () => void
}

export default function EmergencyAlertModal({ vendorName, aquaScore, onViewAlternatives, onDismiss }: EmergencyAlertModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 animate-scale-in">
        <button onClick={onDismiss} className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100">
          ✕
        </button>
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-8 h-8 text-red-600" fill="currentColor">
              <path d="M12 2L1 21h22L12 2zm0 3.5L20.5 19H3.5L12 5.5zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-red-600 mb-1">Emergency Water Alert!</h2>
            <p className="font-semibold text-slate-800 text-sm">Alert: Vendor "{vendorName}" Quality dropped to {aquaScore}/100.</p>
          </div>
          <p className="text-sm text-slate-600">Our system has detected a drop in water quality. Please choose a safer alternative.</p>
          <div className="w-full bg-red-50 border border-red-100 rounded-xl p-3 text-sm text-red-700 text-left">
            💧 Health comes first. We recommend switching to a higher quality vendor for your safety.
          </div>
          <div className="w-full flex flex-col gap-2">
            <button onClick={onViewAlternatives} className="w-full py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors">
              View New Vendor Recommendations
            </button>
            <button onClick={onDismiss} className="w-full py-3 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
