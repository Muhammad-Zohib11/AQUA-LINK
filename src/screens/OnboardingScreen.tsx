import { useState } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'
import TrustBadges from '../components/shared/TrustBadges'

interface OnboardingScreenProps {
  onContinue: () => void
}

type Language = 'en' | 'ur'

interface OnboardingState {
  locationDetected: boolean
  selectedDistrict: string | null
  language: Language
  languageSwitchLater: boolean
  isDetecting: boolean
}

const districts = ['Saddar Town', 'Clifton', 'Gulshan-e-Iqbal', 'Korangi', 'Malir', 'North Nazimabad', 'West Karachi']

const trustBadges = [
  { icon: '🛡️', title: 'Your Data is Safe', description: 'End-to-end encrypted' },
  { icon: '🪪', title: 'CNIC Recommended', description: 'Verified identity' },
  { icon: '👥', title: 'Trusted by Thousands', description: '50,000+ happy users' },
]

const features = [
  { icon: '🤖', label: 'AI-Enabled Sensor Quality' },
  { icon: '🚚', label: 'Live Delivery Tracking' },
  { icon: '💳', label: 'Secure & Flexible Payments' },
]

export default function OnboardingScreen({ onContinue }: OnboardingScreenProps) {
  const [state, setState] = useState<OnboardingState>({
    locationDetected: false,
    selectedDistrict: null,
    language: 'en',
    languageSwitchLater: false,
    isDetecting: false,
  })
  const [toast, setToast] = useState<string | null>(null)
  const [districtOpen, setDistrictOpen] = useState(false)

  const canContinue = state.locationDetected || !!state.selectedDistrict

  const detectLocation = () => {
    setState(s => ({ ...s, isDetecting: true }))
    setTimeout(() => {
      setState(s => ({ ...s, isDetecting: false, locationDetected: true }))
      setToast('Karachi, Pakistan — Location Detected ✓')
      setTimeout(() => setToast(null), 3000)
    }, 1800)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col pb-36">
      {/* Toast */}
      {toast && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-4 py-2.5 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2 animate-slide-down">
          ✓ {toast}
        </div>
      )}

      {/* Hero Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-800 to-sky-700 rounded-b-3xl shadow-xl">
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=430&h=300&fit=crop&auto=format"
          alt="Karachi city map"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 px-5 pt-8 pb-6">
          <div className="flex items-center justify-between mb-5">
            <AquaLinkLogo size="md" variant="light" />
            <span className="text-blue-200 text-xs bg-white/10 rounded-full px-2.5 py-1">v2.0</span>
          </div>
          <p className="text-blue-200 text-xs font-medium mb-2 tracking-widest uppercase">The Smart Water Supply & Quality Ecosystem</p>
          <h1 className="text-white text-2xl font-bold leading-tight mb-2">Safe Water.<br />Smart Choice.</h1>
          <p className="text-blue-100 text-sm leading-relaxed mb-4">Real-time water quality monitoring and seamless delivery for every household in Karachi.</p>
          {/* AI Badge */}
          <div className="flex items-center gap-2 bg-gradient-to-r from-violet-600/80 to-fuchsia-600/80 backdrop-blur border border-violet-400/40 rounded-2xl px-3 py-2 mb-4 w-full">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-base flex-shrink-0">🧠</div>
            <div>
              <p className="text-white text-[11px] font-bold leading-tight">Powered by Artificial Intelligence</p>
              <p className="text-violet-200 text-[10px] leading-tight">AI sensors analyze water quality in real-time — detecting TDS, pH, turbidity & contaminants instantly</p>
            </div>
            <span className="ml-auto flex-shrink-0 bg-white/20 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">AI</span>
          </div>
          {/* Feature row */}
          <div className="grid grid-cols-3 gap-2">
            {features.map((f) => (
              <div key={f.label} className="bg-white/10 backdrop-blur rounded-xl p-2.5 flex flex-col items-center gap-1.5 text-center">
                <span className="text-2xl">{f.icon}</span>
                <span className="text-white text-[10px] font-medium leading-tight">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form card */}
      <div className="mx-4 -mt-4 bg-white rounded-2xl shadow-lg p-5 flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl">📍</div>
          <div>
            <h2 className="font-bold text-slate-800 text-base">Let's get started!</h2>
            <p className="text-slate-500 text-xs">Detect your location to find nearby vendors.</p>
          </div>
        </div>

        {/* Location detect */}
        <button
          onClick={detectLocation}
          disabled={state.isDetecting || state.locationDetected}
          className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-sm transition-all ${
            state.locationDetected
              ? 'bg-green-50 text-green-700 border-2 border-green-200'
              : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-md shadow-blue-200'
          } disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {state.isDetecting ? (
            <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Detecting...</>
          ) : state.locationDetected ? (
            <>✓ Karachi, Pakistan — Location Detected</>
          ) : (
            <>📍 Detect My Location</>
          )}
        </button>

        {/* District dropdown */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Or select your district</label>
          <div className="relative">
            <button
              onClick={() => setDistrictOpen(!districtOpen)}
              className="w-full flex items-center justify-between px-4 py-3 border-2 border-slate-200 rounded-xl text-sm text-slate-700 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            >
              <span className={state.selectedDistrict ? 'text-slate-800 font-medium' : 'text-slate-400'}>
                {state.selectedDistrict ?? 'Select your District / Karachi Zone'}
              </span>
              <span className={`transition-transform ${districtOpen ? 'rotate-180' : ''}`}>▾</span>
            </button>
            {districtOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden">
                {districts.map(d => (
                  <button
                    key={d}
                    onClick={() => { setState(s => ({ ...s, selectedDistrict: d })); setDistrictOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 transition-colors ${state.selectedDistrict === d ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-700'}`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Language toggle */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Choose Language</label>
          <div className="grid grid-cols-2 gap-2">
            {(['ur', 'en'] as Language[]).map(lang => (
              <button
                key={lang}
                onClick={() => setState(s => ({ ...s, language: lang }))}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                  state.language === lang ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:border-blue-300'
                }`}
              >
                {lang === 'ur' ? <><span>🌐</span> اردو / Urdu</> : <><span className="font-bold">A</span> English</>}
                {state.language === lang && <span className="text-blue-600">✓</span>}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-sm text-slate-600">Switch Language Later</span>
            <button
              onClick={() => setState(s => ({ ...s, languageSwitchLater: !s.languageSwitchLater }))}
              className={`w-11 h-6 rounded-full transition-colors relative ${state.languageSwitchLater ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${state.languageSwitchLater ? 'translate-x-5' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="mx-4 mt-4 bg-white rounded-2xl overflow-hidden shadow-sm">
        <TrustBadges badges={trustBadges} />
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-slate-100 shadow-xl px-5 py-4 z-40">
        <button
          onClick={onContinue}
          disabled={!canContinue}
          className="w-full py-4 rounded-2xl bg-blue-600 text-white font-bold text-base shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
