import React from 'react'
import { cn } from '../utils/cn'

export interface AppShellProps {
  children: React.ReactNode
  className?: string
}

export const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        className={cn('flex min-h-screen flex-col', className)}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    )
  }
)

AppShell.displayName = 'AppShell'

export interface AppShellHeaderProps {
  children: React.ReactNode
  className?: string
  fixed?: boolean
}

export const AppShellHeader = React.forwardRef<HTMLElement, AppShellHeaderProps>(
  ({ children, className, fixed, ...props }, ref) => {
    return (
      <header
        className={cn(
          'border-b bg-white',
          fixed && 'sticky top-0 z-50 shadow-sm',
          className
        )}
        ref={ref}
        {...props}
      >
        <div className="container mx-auto px-4">{children}</div>
      </header>
    )
  }
)

AppShellHeader.displayName = 'AppShellHeader'

export interface AppShellNavbarProps {
  children: React.ReactNode
  className?: string
}

export const AppShellNavbar = React.forwardRef<HTMLElement, AppShellNavbarProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <nav
        className={cn('flex h-16 items-center justify-between', className)}
        ref={ref}
        {...props}
      >
        {children}
      </nav>
    )
  }
)

AppShellNavbar.displayName = 'AppShellNavbar'

export interface AppShellSidebarProps {
  children: React.ReactNode
  className?: string
  width?: 'sm' | 'md' | 'lg'
  position?: 'left' | 'right'
}

export const AppShellSidebar = React.forwardRef<HTMLElement, AppShellSidebarProps>(
  ({ children, className, width = 'md', position = 'left', ...props }, ref) => {
    const widthClasses = {
      sm: 'w-48',
      md: 'w-64',
      lg: 'w-80',
    }

    return (
      <aside
        className={cn(
          'flex-shrink-0 border-gray-200 bg-white',
          widthClasses[width],
          position === 'left' ? 'border-r' : 'border-l',
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </aside>
    )
  }
)

AppShellSidebar.displayName = 'AppShellSidebar'

export interface AppShellMainProps {
  children: React.ReactNode
  className?: string
  withContainer?: boolean
}

export const AppShellMain = React.forwardRef<HTMLElement, AppShellMainProps>(
  ({ children, className, withContainer = true, ...props }, ref) => {
    return (
      <main
        className={cn('flex-1 bg-gray-50', className)}
        ref={ref}
        {...props}
      >
        {withContainer ? (
          <div className="container mx-auto px-4 py-6">{children}</div>
        ) : (
          children
        )}
      </main>
    )
  }
)

AppShellMain.displayName = 'AppShellMain'

export interface AppShellFooterProps {
  children: React.ReactNode
  className?: string
}

export const AppShellFooter = React.forwardRef<HTMLElement, AppShellFooterProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <footer
        className={cn('border-t bg-white', className)}
        ref={ref}
        {...props}
      >
        <div className="container mx-auto px-4 py-6">{children}</div>
      </footer>
    )
  }
)

AppShellFooter.displayName = 'AppShellFooter'

export interface AppShellBodyProps {
  children: React.ReactNode
  className?: string
}

export const AppShellBody = React.forwardRef<HTMLDivElement, AppShellBodyProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        className={cn('flex flex-1 overflow-hidden', className)}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    )
  }
)

AppShellBody.displayName = 'AppShellBody'
