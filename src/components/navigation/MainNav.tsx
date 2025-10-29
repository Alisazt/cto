'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '../Button'
import { cn } from '@/src/utils/cn'

interface NavItem {
  href: string
  label: string
  icon?: string
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: '📅' },
  { href: '/events', label: 'Events', icon: '🎯' },
  { href: '/profile', label: 'Profile', icon: '👤' },
  { href: '/inbox', label: 'Inbox', icon: '📬' },
  { href: '/settings', label: 'Settings', icon: '⚙️' },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1 p-4">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`)
        
        return (
          <Link key={item.href} href={item.href}>
            <Button
              variant={isActive ? 'primary' : 'ghost'}
              fullWidth
              className={cn(
                'justify-start gap-3',
                !isActive && 'text-gray-700 hover:bg-gray-100'
              )}
            >
              {item.icon && <span className="text-lg">{item.icon}</span>}
              {item.label}
            </Button>
          </Link>
        )
      })}
    </nav>
  )
}
