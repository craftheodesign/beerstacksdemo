import { type HTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn'

type Tone = 'default' | 'muted' | 'brand'
type Padding = 'none' | 'sm' | 'md' | 'lg'

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  pad?: boolean | Exclude<Padding, 'none'>
  padding?: Padding
  tone?: Tone
  elevated?: boolean
}

const toneClass: Record<Tone, string> = {
  default: '',
  muted: 'bg-[var(--gray-100)] border-[var(--stroke-subtle)]',
  brand: 'bg-[var(--carrot-100)] border-transparent',
}

const paddingClass: Record<Padding, string> = {
  none: '',
  sm: 'px-5 py-[18px]',
  md: 'card-pad',
  lg: 'px-7 py-8',
}

export function Card({ children, pad, padding, tone = 'default', elevated, className = '', ...rest }: Props) {
  const resolvedPadding =
    padding ?? (typeof pad === 'string' ? pad : pad ? 'md' : 'none')

  return (
    <div
      className={cn(
        'card',
        toneClass[tone],
        paddingClass[resolvedPadding],
        elevated && 'shadow-s1',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
