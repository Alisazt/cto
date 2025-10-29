import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

const gradientBadgeVariants = cva(
  'inline-flex items-center justify-center rounded-full font-semibold text-white shadow-lg transition-all hover:scale-105 active:scale-95',
  {
    variants: {
      gradient: {
        primary: 'bg-gradient-to-r from-blue-500 to-purple-600',
        sunset: 'bg-gradient-to-r from-orange-500 to-pink-600',
        ocean: 'bg-gradient-to-r from-cyan-500 to-blue-600',
        forest: 'bg-gradient-to-r from-green-500 to-emerald-600',
        fire: 'bg-gradient-to-r from-red-500 to-orange-600',
        lavender: 'bg-gradient-to-r from-purple-500 to-pink-600',
        midnight: 'bg-gradient-to-r from-indigo-900 to-purple-900',
        gold: 'bg-gradient-to-r from-yellow-400 to-orange-500',
      },
      size: {
        sm: 'h-5 px-2.5 text-xs',
        md: 'h-6 px-3 text-sm',
        lg: 'h-8 px-4 text-base',
        xl: 'h-10 px-5 text-lg',
      },
      animated: {
        true: 'animate-pulse',
      },
    },
    defaultVariants: {
      gradient: 'primary',
      size: 'md',
    },
  }
)

export interface GradientBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof gradientBadgeVariants> {
  icon?: React.ReactNode
}

export const GradientBadge = React.forwardRef<HTMLSpanElement, GradientBadgeProps>(
  ({ className, gradient, size, animated, icon, children, ...props }, ref) => {
    return (
      <span
        className={cn(gradientBadgeVariants({ gradient, size, animated }), className)}
        ref={ref}
        {...props}
      >
        {icon && <span className="mr-1.5">{icon}</span>}
        {children}
      </span>
    )
  }
)

GradientBadge.displayName = 'GradientBadge'
