interface StepProgressBarProps {
  steps: string[]
  currentStep: number
}

export default function StepProgressBar({ steps, currentStep }: StepProgressBarProps) {
  return (
    <div className="flex items-center w-full">
      {steps.map((step, i) => {
        const done = i < currentStep
        const active = i === currentStep
        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                done ? 'bg-blue-600 border-blue-600 text-white' :
                active ? 'bg-blue-600 border-blue-600 text-white' :
                'bg-white border-slate-300 text-slate-400'
              }`}>
                {done ? '✓' : i + 1}
              </div>
              <span className={`text-[9px] font-medium whitespace-nowrap ${active ? 'text-blue-600' : done ? 'text-blue-500' : 'text-slate-400'}`}>{step}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-1 mb-4 ${done ? 'bg-blue-600' : 'bg-slate-200'}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}
