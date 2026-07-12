import { useState, useEffect, useRef } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'
import BottomNavBar from '../components/shared/BottomNavBar'

const transactions = [
  { id: 'T1', type: 'debit' as const, label: 'Auto-Debited for Order #102', sub: '20L Bottle x 2 · 14 July 2025, 10:32 AM', amount: -350, balance: 2500, iconColor: 'green' },
  { id: 'T2', type: 'credit' as const, label: 'Money Added via JazzCash', sub: '12 July 2025, 06:15 PM', amount: 2000, balance: 2850, iconColor: 'blue' },
  { id: 'T3', type: 'debit' as const, label: 'Auto-Debited for Order #101', sub: '20L Bottle x 1 · 10 July 2025, 11:05 AM', amount: -400, balance: 850, iconColor: 'purple' },
]

const amounts = [500, 1000, 2000, 5000]

interface WaterWalletScreenProps {
  onNavigate: (screen: any) => void
}

function DonutRing() {
  const [animated, setAnimated] = useState(false)
  const r = 44
  const circ = 2 * Math.PI * r
  const pct = 0.8
  const dash = circ * pct

  useEffect(() => { setTimeout(() => setAnimated(true), 300) }, [])

  return (
    <svg width="100" height="100" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
      <circle cx="50" cy="50" r={r} fill="none" stroke="#1e40af" strokeWidth="8"
        strokeDasharray={`${animated ? dash : 0} ${circ}`}
        strokeDashoffset={circ * 0.25}
        strokeLinecap="round"
        style={{ transition: 'stroke-dasharray 1.2s ease-out' }}
      />
      <text x="50" y="46" textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="bold" fill="#1e293b">80%</text>
      <text x="50" y="60" textAnchor="middle" fontSize="7" fill="#94a3b8">of Budget</text>
    </svg>
  )
}

export default function WaterWalletScreen({ onNavigate }: WaterWalletScreenProps) {
  const [selectedAmount, setSelectedAmount] = useState(1000)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showAutoModal, setShowAutoModal] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [autoEnabled, setAutoEnabled] = useState(true)
  const transactionRef = useRef<HTMLDivElement>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const handleAddMoney = () => {
    setShowAddModal(false)
    showToast(`PKR ${selectedAmount.toLocaleString()} added!`)
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-28">
      {toast && (
        <div className="fixed top-12 left-1/2 -translate-x-1/2 z-50 bg-green-600 text-white px-4 py-2.5 rounded-full text-sm font-semibold shadow-lg animate-slide-down">
          ✓ {toast}
        </div>
      )}
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-800 to-sky-700 px-4 pb-6">
        <div className="flex items-center justify-between py-3">
          <AquaLinkLogo size="sm" variant="light" />
          <div className="flex items-center gap-2">
            <div className="relative"><span className="text-white text-xl">🔔</span><span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center font-bold">3</span></div>
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">A</div>
          </div>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-white font-bold text-xl">My Water Wallet</h1>
            <p className="text-blue-200 text-xs mt-0.5">Manage your balance, payments & history</p>
          </div>
          <span className="text-4xl">💧</span>
        </div>
      </div>

      <div className="px-4 -mt-4 flex flex-col gap-4">
        {/* Balance card */}
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-slate-500 font-semibold mb-1">Current Balance</p>
              <p className="text-3xl font-bold text-slate-900">PKR 2,500</p>
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full font-semibold mt-1">
                ✓ Sufficient Balance
              </span>
              <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                Last Updated: 14 July 2025, 09:40 AM
                <button className="text-blue-500">🔄</button>
              </p>
            </div>
            <DonutRing />
          </div>
        </div>

        {/* Quick actions */}
        <div className="bg-white rounded-2xl p-3">
          <div className="grid grid-cols-4 divide-x divide-slate-100">
            {[
              { icon: '₹', label: 'Add Money', action: () => setShowAddModal(true), color: 'bg-blue-100 text-blue-600' },
              { icon: '🔄', label: 'Auto Recharge', action: () => setShowAutoModal(true), color: 'bg-green-100 text-green-600' },
              { icon: '📄', label: 'History', action: () => transactionRef.current?.scrollIntoView({ behavior: 'smooth' }), color: 'bg-purple-100 text-purple-600' },
              { icon: '🎁', label: 'Voucher', action: () => {}, color: 'bg-amber-100 text-amber-600' },
            ].map(item => (
              <button key={item.label} onClick={item.action} className="flex flex-col items-center gap-1.5 py-1 px-1">
                <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center text-base font-bold`}>{item.icon}</div>
                <span className="text-[10px] text-slate-600 font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Add money */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800 text-sm">Add Money</h3>
            <button className="text-xs text-blue-600 font-semibold">Enter Amount ✏</button>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-4">
            {amounts.map(a => (
              <button
                key={a}
                onClick={() => setSelectedAmount(a)}
                className={`py-2 rounded-xl text-xs font-bold border-2 transition-all ${selectedAmount === a ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 text-slate-600 hover:border-blue-300'}`}
              >
                +{a >= 1000 ? `${a / 1000}K` : a}
              </button>
            ))}
          </div>
          <button onClick={() => setShowAddModal(true)} className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-100">
            (+) Add Money Now
          </button>
        </div>

        {/* Auto recharge */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔄</span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-slate-800 text-sm">Auto Recharge is {autoEnabled ? 'ON' : 'OFF'}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${autoEnabled ? 'bg-green-200 text-green-700' : 'bg-slate-200 text-slate-500'}`}>{autoEnabled ? 'Active' : 'Inactive'}</span>
                </div>
                <p className="text-xs text-slate-600">Auto-recharge when balance falls below PKR 1,000.</p>
              </div>
            </div>
            <button onClick={() => setShowAutoModal(true)} className="text-xs border border-slate-300 px-2.5 py-1.5 rounded-lg font-semibold text-slate-600 hover:bg-white">
              ⚙ Manage
            </button>
          </div>
        </div>

        {/* Transactions */}
        <div ref={transactionRef} className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-800 text-sm">Recent Transactions</h3>
            <button className="text-xs text-blue-600 font-semibold">View All ›</button>
          </div>
          <div className="flex flex-col divide-y divide-slate-100">
            {transactions.map(tx => (
              <div key={tx.id} className="flex items-center gap-3 py-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
                  tx.iconColor === 'green' ? 'bg-green-100' : tx.iconColor === 'blue' ? 'bg-blue-100' : 'bg-purple-100'
                }`}>
                  {tx.type === 'credit' ? '↓' : '↑'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">{tx.label}</p>
                  <p className="text-[10px] text-slate-400">{tx.sub}</p>
                  <p className="text-[10px] text-slate-400">Balance: PKR {tx.balance.toLocaleString()}</p>
                </div>
                <div className="text-right flex-shrink-0 flex items-center gap-1">
                  <div>
                    <p className={`text-sm font-bold ${tx.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                      {tx.type === 'credit' ? '+' : '-'}PKR {Math.abs(tx.amount)}
                    </p>
                  </div>
                  <span className="text-slate-300">›</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add money modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end justify-center">
          <div className="w-full max-w-[430px] bg-white rounded-t-3xl p-5 animate-slide-down">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4" />
            <h3 className="font-bold text-slate-800 text-base mb-4">Add PKR {selectedAmount.toLocaleString()}</h3>
            <div className="flex flex-col gap-2 mb-4">
              {[{ id: 'jazz', label: 'JazzCash', icon: '📱' }, { id: 'cod', label: 'Cash on Delivery', icon: '💵' }, { id: 'bank', label: 'Bank Transfer', icon: '🏦' }].map(opt => (
                <button key={opt.id} className="flex items-center gap-3 p-3 border-2 border-blue-200 rounded-xl bg-blue-50 text-left">
                  <span className="text-2xl">{opt.icon}</span>
                  <span className="font-semibold text-slate-800 text-sm">{opt.label}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-3 border-2 border-slate-200 rounded-xl font-semibold text-slate-600">Cancel</button>
              <button onClick={handleAddMoney} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold">Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* Auto recharge modal */}
      {showAutoModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end justify-center">
          <div className="w-full max-w-[430px] bg-white rounded-t-3xl p-5">
            <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4" />
            <h3 className="font-bold text-slate-800 text-base mb-4">Auto Recharge Settings</h3>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-slate-700">Auto Recharge</span>
              <button onClick={() => setAutoEnabled(!autoEnabled)} className={`w-12 h-6 rounded-full transition-colors relative ${autoEnabled ? 'bg-blue-600' : 'bg-slate-200'}`}>
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${autoEnabled ? 'translate-x-6' : ''}`} />
              </button>
            </div>
            <div className="flex flex-col gap-3 mb-4">
              <div>
                <label className="text-xs text-slate-500 font-semibold mb-1 block">Minimum Balance Threshold</label>
                <input defaultValue="1000" className="w-full border-2 border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="text-xs text-slate-500 font-semibold mb-1 block">Top-up Amount</label>
                <input defaultValue="2000" className="w-full border-2 border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowAutoModal(false)} className="flex-1 py-3 border-2 border-slate-200 rounded-xl font-semibold text-slate-600">Cancel</button>
              <button onClick={() => { setShowAutoModal(false); showToast('Auto recharge settings saved!') }} className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold">Save</button>
            </div>
          </div>
        </div>
      )}

      <BottomNavBar activeTab="wallet" onNavigate={onNavigate} />
    </div>
  )
}
