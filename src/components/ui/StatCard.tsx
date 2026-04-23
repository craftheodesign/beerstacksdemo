import { type ReactNode } from 'react'
import { Card } from './Card'
import { cn } from './cn'

type Tone = 'default' | 'brand' | 'positive' | 'warning' | 'danger'

interface Props {
  label: ReactNode
  value: ReactNode
  hint?: ReactNode
  icon?: ReactNode
  tone?: Tone
  className?: string
}

const valueToneClass: Record<Tone, string> = {
  default: '',
  brand: 'text-[var(--carrot-700)]',
  positive: 'text-[var(--green-700)]',
  warning: 'text-[var(--yellow-700)]',
  danger: 'text-[var(--red-700)]',
}

export function StatCard({ label, value, hint, icon, tone = 'default', className = '' }: Props) {
  return (
    <Card padding="none" className={cn('stat', className)}>
      <div className="stat-label">
        {icon}
        {label}
      </div>
      <div className={cn('stat-value', valueToneClass[tone])}>
        {value}
      </div>
      {hint && <div className="stat-delta">{hint}</div>}
    </Card>
  )
}
