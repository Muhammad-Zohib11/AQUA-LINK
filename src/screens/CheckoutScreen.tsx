import { useState } from 'react'
import AquaLinkLogo from '../components/shared/AquaLinkLogo'
import StepProgressBar from '../components/shared/StepProgressBar'

type PaymentMethod = 'cod' | 'jazzcash' | 'bank_transfer'
type BillingPreference = 'one_time' | 'installments'

interface CheckoutScreenProps {
  onBack: () => void
  onConfirm: () => void
}

const paymentOptions: { id: PaymentMethod; label: string; icon: string; sub: string }[] = [
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', sub: 'COD' },
  { id: 'jazzcash', label: 'JazzCash', icon: '📱', sub: 'Mobile Wallet' },
  { id: 'bank_transfer', label: 'Bank Transfer', icon: '🏦', sub: 'Raast / IBFT' },
]

export default function CheckoutScreen({ onBack, onConfirm }: CheckoutScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('cod')
  const [billing, setBilling] = useState<BillingPreference>('one_time')
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [reportExpanded, setReportExpanded] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const subtotal = 350
  const delivery = 50
  const service = 20
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0
  const total = subtotal + delivery + service - discount

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'AQUA10') setCouponApplied(true)
  }

  const handlePlaceOrder = () => {
    setIsLoading(true)
    setTimeout(() => { setIsLoading(false); onConfirm() }, 1500)
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="sticky top-9 z-30 bg-gradient-to-r from-blue-800 to-sky-700 px-4 py-3 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <button onClick={onBack} className="text-white text-xl">←</button>
          <AquaLinkLogo size="sm" variant="light" />
          <div className="w-8" />
        </div>
        <div className="text-center">
          <p className="text-white font-bold text-sm">Checkout & Billing</p>
          <p className="text-blue-200 text-xs">🛡️ 100% Secure Checkout</p>
        </div>
      </div>

      <div className="px-4 pt-4 flex flex-col gap-4">
        {/* Step progress */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <StepProgressBar steps={['Select Plan', 'Address', 'Payment', 'Confirm']} currentStep={2} />
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase mb-3">Order Summary</h2>
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">💧</div>
            <div className="flex-1">
              <p className="font-semibold text-slate-800 text-sm">AQUA Water 20 Liters (1 Bottle)</p>
              <p className="text-xs text-slate-500">AQUA Water Plant · Korangi</p>
            </div>
            <span className="font-bold text-blue-700">Rs. 350</span>
          </div>
          <div className="flex flex-col gap-1.5 text-sm mb-3">
            {[
              ['Plan Type', 'Monthly Subscription'],
              ['Quantity', '1 Bottle (20L)'],
              ['Delivery Address', 'House #45, Korangi #4, Karachi'],
              ['Delivery Date', '15 July 2025'],
              ['Time Slot', '10:00 AM – 12:00 PM'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="text-slate-500 text-xs">{k}</span>
                <span className="text-slate-700 text-xs font-medium">{v}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-100 pt-3 flex flex-col gap-1.5">
            {[
              ['Subtotal', `Rs. ${subtotal}`],
              ['Delivery Charges', `Rs. ${delivery}`],
              ['Service Fee', `Rs. ${service}`],
              ...(couponApplied ? [['Coupon Discount (10%)', `-Rs. ${discount}`]] : []),
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between text-xs">
                <span className="text-slate-500">{k}</span>
                <span className={k.includes('Discount') ? 'text-green-600 font-semibold' : 'text-slate-700'}>{v}</span>
              </div>
            ))}
            <div className="flex justify-between pt-1.5 border-t border-slate-100">
              <span className="font-bold text-slate-800 text-sm">Total Amount</span>
              <span className="font-bold text-blue-700 text-sm">Rs. {total}</span>
            </div>
          </div>
          <div className="mt-3 bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-start gap-2">
            <span className="text-blue-600">🛡️</span>
            <p className="text-xs text-blue-700 font-medium">100% pure water or your money back. Quality tested & certified.</p>
          </div>
        </div>

        {/* Payment method */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase mb-3">Payment Method</h2>
          <div className="flex flex-col gap-2">
            {paymentOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => setSelectedPayment(opt.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${selectedPayment === opt.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-blue-200'}`}
              >
                <span className="text-2xl">{opt.icon}</span>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-slate-800 text-sm">{opt.label}</p>
                  <p className="text-xs text-slate-500">{opt.sub}</p>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedPayment === opt.id ? 'border-blue-600' : 'border-slate-300'}`}>
                  {selectedPayment === opt.id && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                </div>
              </button>
            ))}
          </div>
          <button className="mt-2 text-xs text-blue-600 font-semibold w-full text-left">+ More Payment Options ▾</button>
        </div>

        {/* Billing preference */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase mb-3">Billing Preference</h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'one_time' as const, label: 'Pay All at Once', sub: 'One-time Payment' },
              { id: 'installments' as const, label: 'Easy Installments', sub: 'EWI · Interest-free' },
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setBilling(opt.id)}
                className={`p-3 rounded-xl border-2 text-left transition-all ${billing === opt.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}
              >
                <p className="font-semibold text-slate-800 text-xs">{opt.label}</p>
                <p className="text-[10px] text-slate-500">{opt.sub}</p>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-green-700 bg-green-50 rounded-lg px-3 py-2">💚 Save More! Pay all at once and avoid any installment hassle.</p>
        </div>

        {/* Coupon */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-bold text-slate-800 text-xs tracking-wider uppercase mb-3">Apply Coupon (Optional)</h2>
          {couponApplied ? (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl p-3">
              <span className="text-green-600">✓</span>
              <span className="text-green-700 font-semibold text-sm">10% discount applied!</span>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                value={coupon}
                onChange={e => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 border-2 border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <button onClick={handleApplyCoupon} className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">Apply</button>
            </div>
          )}
          <p className="text-[10px] text-slate-400 mt-1.5">🔒 Your payment details are secure and encrypted. We do not store your card information.</p>
        </div>

        {/* Monthly report preview */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button onClick={() => setReportExpanded(!reportExpanded)} className="w-full flex items-center justify-between p-4">
            <span className="font-bold text-slate-800 text-xs tracking-wider uppercase">Monthly Consumption Report Preview</span>
            <span className="text-slate-400 transition-transform" style={{ transform: reportExpanded ? 'rotate(180deg)' : 'none' }}>▾</span>
          </button>
          {reportExpanded && (
            <div className="px-4 pb-4 border-t border-slate-100">
              <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs mb-3">
                {[['Monthly Usage', '20 Bottles / 400L'], ['Avg Quality', '92/100'], ['Total Spend', 'Rs. 4,200'], ['Deliveries', '20 on-time']].map(([k, v]) => (
                  <div key={k} className="bg-slate-50 rounded-lg p-2">
                    <p className="text-slate-500">{k}</p>
                    <p className="font-bold text-slate-800">{v}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {['Monthly usage summary', 'Water quality trends', 'Order & payment history', 'Recommendations'].map(item => (
                  <div key={item} className="flex items-center gap-2 text-xs text-slate-700">
                    <span className="text-green-500">✓</span> {item}
                  </div>
                ))}
              </div>
              <button className="mt-3 text-xs text-blue-600 font-semibold">View Full Report →</button>
            </div>
          )}
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 gap-2 pb-4">
          {[
            { icon: '💧', t: '100% Pure & Safe' },
            { icon: '🚚', t: 'On-Time Delivery' },
            { icon: '🔒', t: 'Secure Payments' },
            { icon: '📞', t: '24/7 Support' },
          ].map(b => (
            <div key={b.t} className="bg-white rounded-xl p-2.5 flex items-center gap-2 shadow-sm border border-slate-100">
              <span className="text-lg">{b.icon}</span>
              <span className="text-xs font-medium text-slate-700">{b.t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-slate-100 shadow-xl px-4 py-3 z-40">
        <button
          onClick={handlePlaceOrder}
          disabled={isLoading}
          className="w-full py-4 rounded-2xl bg-blue-900 text-white font-bold text-base hover:bg-blue-800 active:scale-95 transition-all shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {isLoading ? <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Processing...</> : `🔒 PLACE ORDER   Rs. ${total} ›`}
        </button>
      </div>
    </div>
  )
}
