import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
  children: ReactNode
}

export function Chip({ selected, className = '', children, ...rest }: Props) {
  return (
    <button
      type={rest.type ?? 'button'}
      className={cn(
        'chip',
        selected && 'selected',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
