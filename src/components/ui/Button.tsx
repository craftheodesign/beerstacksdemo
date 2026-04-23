import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn'

type Variant = 'primary' | 'secondary' | 'neutral' | 'outline' | 'ghost' | 'critical' | 'link'
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'inline'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  full?: boolean
  children: ReactNode
}

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-outline',
  neutral: 'btn-neutral',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
  critical: 'btn-critical',
  link: 'text-text-accent hover:text-text-brand',
}

const sizeClass: Record<Size, string> = {
  xs: 'btn-sm',
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
  icon: 'icon-btn',
  inline: '',
}

export function Button({ variant = 'neutral', size = 'md', full, className = '', children, ...rest }: Props) {
  const isInline = size === 'inline'
  const isIcon = size === 'icon'

  return (
    <button
      type={rest.type ?? 'button'}
      className={cn(
        isInline
          ? 'inline-flex items-center justify-center gap-1.5 whitespace-nowrap border-none bg-transparent p-0 font-semibold tracking-[-0.01em] transition-colors'
          : isIcon
            ? 'icon-btn'
            : 'btn',
        '[&_svg]:w-4 [&_svg]:h-4',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variantClass[variant],
        sizeClass[size],
        full && !isInline && !isIcon && 'btn-full',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
