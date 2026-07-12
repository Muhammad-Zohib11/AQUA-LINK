interface LoadingSkeletonProps {
  width?: string
  height?: string
  borderRadius?: string
}

export default function LoadingSkeleton({ width = '100%', height = '16px', borderRadius = '4px' }: LoadingSkeletonProps) {
  return (
    <div
      className="animate-pulse bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%]"
      style={{ width, height, borderRadius }}
    />
  )
}
