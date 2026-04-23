import { type ReactNode } from 'react'
import { cn } from './cn'

interface Props {
  children: ReactNode
  label?: string
  className?: string
  onUnlock: () => void
}

export function PriceMask({
  children,
  label = '로그인 후 가격 확인',
  className = '',
  onUnlock,
}: Props) {
  return (
    <button
      type="button"
      className={cn('relative block w-full text-left', className)}
      onClick={event => {
        event.stopPropagation()
        onUnlock()
      }}
    >
      <div className="pointer-events-none select-none blur-[6px] opacity-80">
        {children}
      </div>
      <span className="pointer-events-none absolute inset-0 flex items-stretch justify-start">
        <span className="flex w-full items-center rounded-pill bg-white/92 px-3 py-1 text-[11px] font-semibold text-text-subtle shadow-s1 backdrop-blur-sm">
          {label}
        </span>
      </span>
    </button>
  )
}
