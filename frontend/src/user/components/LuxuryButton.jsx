import React, { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export const LuxuryButton = forwardRef(function LuxuryButton(
  {
    children,
    as: Component = 'button',
    variant = 'gold',
    size = 'default',
    icon,
    className,
    ...props
  },
  ref
) {
  const isGold = variant === 'gold'

  const sizeClasses = {
    sm: 'min-h-[40px] px-5 py-2 text-[11px]',
    default: 'min-h-[44px] px-7 py-3 text-xs',
    lg: 'min-h-[52px] px-9 py-3.5 text-sm'
  }[size] || 'min-h-[44px] px-7 py-3 text-xs'

  const variantClasses = isGold
    ? 'bg-[#866622] hover:bg-[#70541a] text-white border border-[#9e7c30]/70'
    : 'bg-[#222627] hover:bg-[#171a1b] text-white border border-neutral-700'

  return (
    <Component
      ref={ref}
      className={cn(
        'group relative inline-flex items-center justify-center rounded-lg cursor-pointer select-none whitespace-nowrap transition-colors duration-150 active:opacity-90 font-medium tracking-widest uppercase gap-2.5',
        variantClasses,
        sizeClasses,
        className
      )}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>}
      {children}
    </Component>
  )
})
