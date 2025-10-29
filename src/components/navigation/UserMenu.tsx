'use client'

import { Avatar } from '../Avatar'
import { Typography } from '../Typography'
import { IconButton } from '../IconButton'
import { placeholderUser } from '@/src/utils/placeholder-data'

export function UserMenu() {
  return (
    <div className="flex items-center gap-3">
      <IconButton
        icon={<span>🔔</span>}
        ariaLabel="Notifications"
        variant="ghost"
        size="sm"
      />
      <div className="flex items-center gap-2">
        <Avatar
          size="sm"
          src={placeholderUser.avatar}
          alt={placeholderUser.name}
        />
        <div className="hidden md:block">
          <Typography variant="subtitle2" className="leading-tight">
            {placeholderUser.name}
          </Typography>
          <Typography variant="caption" color="muted" className="leading-tight">
            {placeholderUser.role}
          </Typography>
        </div>
      </div>
    </div>
  )
}
