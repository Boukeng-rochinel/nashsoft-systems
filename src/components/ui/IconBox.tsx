import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

type Variant = 'soft' | 'solid' | 'circle' | 'dark' | 'outline'

const variants: Record<Variant, string> = {
  /** Light-blue tile with blue icon (light cards). */
  soft: 'rounded-md bg-brand-50 text-brand',
  /** Solid brand tile with white icon (services grid, process). */
  solid: 'rounded-md bg-brand text-white',
  /** Solid brand circle (process steps). */
  circle: 'rounded-full bg-brand text-white',
  /** Solid tile for dark sections. */
  dark: 'rounded-md bg-brand text-white',
  /** Thin outlined circle (hero highlights). */
  outline: 'rounded-full border border-line-strong bg-white text-brand',
}

const sizes = { sm: 'size-9 [&>svg]:size-4', md: 'size-11 [&>svg]:size-5', lg: 'size-14 [&>svg]:size-6' }

export function IconBox({ icon: Icon, variant = 'soft', size = 'md', className }: { icon: LucideIcon; variant?: Variant; size?: keyof typeof sizes; className?: string }) {
  return (
    <span aria-hidden className={cn('inline-flex shrink-0 items-center justify-center', variants[variant], sizes[size], className)}>
      <Icon strokeWidth={1.8} />
    </span>
  )
}
