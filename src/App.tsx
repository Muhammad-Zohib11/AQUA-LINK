import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import OnboardingScreen from './screens/OnboardingScreen'
import CustomerHomeScreen from './screens/CustomerHomeScreen'
import VendorDetailScreen from './screens/VendorDetailScreen'
import CheckoutScreen from './screens/CheckoutScreen'
import DeliveryTrackingScreen from './screens/DeliveryTrackingScreen'
import VendorDashboardScreen from './screens/VendorDashboardScreen'
import AdminDashboardScreen from './screens/AdminDashboardScreen'
import WaterWalletScreen from './screens/WaterWalletScreen'
import MyImpactScreen from './screens/MyImpactScreen'
import VendorListWithAlertScreen from './screens/VendorListWithAlertScreen'
import TeamsScreen from './screens/TeamsScreen'

const queryClient = new QueryClient()

type Screen =
  | 'onboarding'
  | 'home'
  | 'vendor-detail'
  | 'checkout'
  | 'tracking'
  | 'vendor-dashboard'
  | 'admin-dashboard'
  | 'wallet'
  | 'impact'
  | 'vendors'
  | 'teams'

const navItems: { id: Screen; label: string; emoji: string }[] = [
  { id: 'onboarding', label: 'Onboarding', emoji: '👋' },
  { id: 'home', label: 'Home', emoji: '🏠' },
  { id: 'vendors', label: 'Vendors + Alert', emoji: '⚠️' },
  { id: 'vendor-detail', label: 'Vendor Detail', emoji: '💧' },
  { id: 'checkout', label: 'Checkout', emoji: '🛒' },
  { id: 'tracking', label: 'Tracking', emoji: '🚚' },
  { id: 'vendor-dashboard', label: 'Vendor Portal', emoji: '📊' },
  { id: 'admin-dashboard', label: 'Admin', emoji: '🔐' },
  { id: 'wallet', label: 'Wallet', emoji: '💳' },
  { id: 'impact', label: 'Eco Impact', emoji: '🌿' },
  { id: 'teams', label: 'Our Team', emoji: '👥' },
]

export default function App() {
  const [screen, setScreen] = useState<Screen>('onboarding')
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = (s: Screen) => { setScreen(s); setMenuOpen(false) }

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding': return <OnboardingScreen onContinue={() => navigate('home')} />
      case 'home': return <CustomerHomeScreen onNavigate={navigate} />
      case 'vendor-detail': return <VendorDetailScreen onBack={() => navigate('home')} onCheckout={() => navigate('checkout')} />
      case 'checkout': return <CheckoutScreen onBack={() => navigate('vendor-detail')} onConfirm={() => navigate('tracking')} />
      case 'tracking': return <DeliveryTrackingScreen onBack={() => navigate('home')} />
      case 'vendor-dashboard': return <VendorDashboardScreen />
      case 'admin-dashboard': return <AdminDashboardScreen />
      case 'wallet': return <WaterWalletScreen onNavigate={navigate} />
      case 'impact': return <MyImpactScreen onBack={() => navigate('home')} />
      case 'vendors': return <VendorListWithAlertScreen onNavigate={navigate} />
      case 'teams': return <TeamsScreen onBack={() => navigate('home')} />
      default: return <OnboardingScreen onContinue={() => navigate('home')} />
    }
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-start">
        {/* Top nav switcher */}
        <div className="w-full max-w-[430px] relative z-50">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-slate-900/95 backdrop-blur border-b border-slate-700 px-4 py-2 flex items-center justify-between z-50"
          >
            <span className="text-white text-xs font-medium">AquaLink Demo</span>
            <div className="flex items-center gap-2">
              <span className="text-slate-300 text-xs">{navItems.find(n => n.id === screen)?.emoji} {navItems.find(n => n.id === screen)?.label}</span>
              <span className="text-slate-400 text-sm">{menuOpen ? '▲' : '▼'}</span>
            </div>
          </button>
          {menuOpen && (
            <div className="fixed top-9 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-slate-800 border border-slate-700 rounded-b-2xl shadow-2xl z-50 py-2">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-slate-700 transition-colors ${screen === item.id ? 'text-blue-400 bg-slate-700/50' : 'text-slate-300'}`}
                >
                  <span>{item.emoji}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                  {screen === item.id && <span className="ml-auto text-blue-400 text-xs">● Active</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="w-full max-w-[430px] mt-9 min-h-screen bg-white relative">
          {renderScreen()}
        </div>
      </div>
    </QueryClientProvider>
  )
}
