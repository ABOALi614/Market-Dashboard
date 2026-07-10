import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
}

const statusConfig = {
  'in-stock': { label: 'In Stock', className: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' },
  'low-stock': { label: 'Low Stock', className: 'bg-amber-500/10 text-amber-500 border-amber-500/20' },
  'out-of-stock': { label: 'Out of Stock', className: 'bg-rose-500/10 text-rose-500 border-rose-500/20' },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span className={cn(
      'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
      config.className
    )}>
      {config.label}
    </span>
  )
}
