import { type ReactNode } from 'react'
import { cn } from './cn'

interface Props {
  title: ReactNode
  description?: ReactNode
  meta?: ReactNode
  actions?: ReactNode
  className?: string
}

export function PageHeader({ title, description, meta, actions, className = '' }: Props) {
  return (
    <div className={cn('page-head', className)}>
      <div>
        {meta && <div className="row" style={{ gap: 10, marginBottom: 6 }}>{meta}</div>}
        <div className="page-title">{title}</div>
        {description && <div className="page-sub">{description}</div>}
      </div>
      {actions && <div className="row" style={{ gap: 8 }}>{actions}</div>}
    </div>
  )
}
