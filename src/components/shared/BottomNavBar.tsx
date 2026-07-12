type TabId = 'home' | 'orders' | 'new_order' | 'cart' | 'profile' | 'wallet' | 'tracking'

interface BottomNavBarProps {
  activeTab: TabId
  onNavigate?: (tab: TabId) => void
}

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'orders', label: 'Orders', icon: '📦' },
  { id: 'new_order', label: '', icon: '+' },
  { id: 'wallet', label: 'Wallet', icon: '💳' },
  { id: 'profile', label: 'Profile', icon: '👤' },
]

export default function BottomNavBar({ activeTab, onNavigate }: BottomNavBarProps) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-slate-200 shadow-lg z-50">
      <div className="flex items-center justify-around px-2 py-1">
        {tabs.map((tab) => {
          if (tab.id === 'new_order') {
            return (
              <button
                key={tab.id}
                onClick={() => onNavigate?.(tab.id)}
                className="-mt-5 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-light shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
              >
                +
              </button>
            )
          }
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate?.(tab.id)}
              className={`flex flex-col items-center gap-0.5 py-1 px-2 min-w-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
