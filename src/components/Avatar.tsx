import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../utils/cn'

const avatarVariants = cva(
  'relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gray-100 font-medium text-gray-600 shrink-0',
  {
    variants: {
      size: {
        xs: 'h-6 w-6 text-xs',
        sm: 'h-8 w-8 text-sm',
        md: 'h-10 w-10 text-base',
        lg: 'h-12 w-12 text-lg',
        xl: 'h-16 w-16 text-xl',
        '2xl': 'h-20 w-20 text-2xl',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {
  src?: string
  alt?: string
  fallback?: string
  initials?: string
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, size, src, alt, fallback, initials, ...props }, ref) => {
    const [imgError, setImgError] = React.useState(false)

    const getInitials = () => {
      if (initials) return initials
      if (alt) {
        const names = alt.split(' ')
        if (names.length >= 2) {
          return `${names[0][0]}${names[1][0]}`.toUpperCase()
        }
        return alt.substring(0, 2).toUpperCase()
      }
      return fallback || '?'
    }

    return (
      <div
        className={cn(avatarVariants({ size }), className)}
        ref={ref}
        {...props}
      >
        {src && !imgError ? (
          <img
            src={src}
            alt={alt || 'Avatar'}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="select-none">{getInitials()}</span>
        )}
      </div>
    )
  }
)

Avatar.displayName = 'Avatar'

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  max?: number
  size?: VariantProps<typeof avatarVariants>['size']
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, children, max = 3, size = 'md', ...props }, ref) => {
    const childArray = React.Children.toArray(children)
    const visibleChildren = max ? childArray.slice(0, max) : childArray
    const hiddenCount = childArray.length - visibleChildren.length

    return (
      <div className={cn('flex -space-x-2', className)} ref={ref} {...props}>
        {visibleChildren.map((child, index) => (
          <div key={index} className="ring-2 ring-white">
            {child}
          </div>
        ))}
        {hiddenCount > 0 && (
          <div className="ring-2 ring-white">
            <Avatar size={size} initials={`+${hiddenCount}`} />
          </div>
        )}
      </div>
    )
  }
)

AvatarGroup.displayName = 'AvatarGroup'
