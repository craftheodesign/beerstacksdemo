import { type ReactNode } from 'react'
import { cn } from './cn'

type BadgeVariant = 'neutral' | 'brand' | 'info' | 'positive' | 'warning' | 'critical'

interface Props {
  variant?: BadgeVariant
  dot?: boolean
  children: ReactNode
  className?: string
}

const variantClass: Record<BadgeVariant, string> = {
  neutral: 'neutral',
  brand: 'brand',
  info: 'info',
  positive: 'positive',
  warning: 'warning',
  critical: 'critical',
}

export function Badge({ variant = 'neutral', dot, children, className = '' }: Props) {
  return (
    <span
      className={cn(
        'badge',
        variantClass[variant],
        className,
      )}
    >
      {dot && (
        <span className="badge-dot" />
      )}
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeVariant> = {
    '결제완료': 'info',
    '판매사확인': 'warning',
    '출고처리': 'brand',
    '배송완료': 'positive',
    '수령완료': 'neutral',
  }
  return <Badge variant={map[status] ?? 'neutral'} dot>{status}</Badge>
}
