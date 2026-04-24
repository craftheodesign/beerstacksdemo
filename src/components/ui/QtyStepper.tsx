import { IconMinus, IconPlus } from '../../icons'
import { cn } from './cn'

interface Props {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  size?: 'sm' | 'lg'
  className?: string
}

export function QtyStepper({ value, onChange, min = 1, max, size = 'sm', className }: Props) {
  const iconSize = size === 'lg' ? 14 : 12
  return (
    <div className={cn('qty-stepper', size === 'lg' && 'h-10 [&_button]:h-10 [&_button]:w-10 [&_.qty]:min-w-[48px] [&_.qty]:text-body-md', className)}>
      <button
        className="grid place-items-center leading-none"
        onClick={() => onChange(Math.max(min, value - 1))}
        type="button"
      >
        <IconMinus size={iconSize} />
      </button>
      <span className="qty">
        {value}
      </span>
      <button
        className="grid place-items-center leading-none"
        onClick={() => onChange(max !== undefined ? Math.min(max, value + 1) : value + 1)}
        type="button"
      >
        <IconPlus size={iconSize} />
      </button>
    </div>
  )
}
