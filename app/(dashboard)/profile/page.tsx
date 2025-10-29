'use client'

import { useState } from 'react'
import { Button } from '@/src/components/Button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/src/components/Card'
import { Typography } from '@/src/components/Typography'
import { Avatar } from '@/src/components/Avatar'
import { Tag } from '@/src/components/Tag'
import { GradientBadge } from '@/src/components/GradientBadge'
import { placeholderUser } from '@/src/utils/placeholder-data'

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: placeholderUser.name,
    email: placeholderUser.email,
    role: placeholderUser.role,
    bio: placeholderUser.bio || '',
    location: 'San Francisco, CA',
    website: 'https://example.com',
  })

  const skills = ['Product Design', 'UI/UX', 'Figma', 'Design Systems', 'Prototyping']
  const stats = [
    { label: 'Events Created', value: '24' },
    { label: 'Events Attended', value: '156' },
    { label: 'Connections', value: '89' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Typography variant="h2">Profile</Typography>
        <Button onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex-row items-start gap-4">
              <Avatar size="xl" src={placeholderUser.avatar} alt={placeholderUser.name} />
              <div className="flex-1">
                {isEditing ? (
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                ) : (
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle>{formData.name}</CardTitle>
                    <GradientBadge gradient="gold" size="sm">
                      Pro
                    </GradientBadge>
                  </div>
                )}
                {isEditing ? (
                  <input
                    type="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                ) : (
                  <Typography variant="body2" color="muted">
                    {formData.email}
                  </Typography>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Typography variant="subtitle2" className="mb-1">
                  Role
                </Typography>
                {isEditing ? (
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  />
                ) : (
                  <Typography variant="body2" color="muted">
                    {formData.role}
                  </Typography>
                )}
              </div>

              <div>
                <Typography variant="subtitle2" className="mb-1">
                  Bio
                </Typography>
                {isEditing ? (
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    rows={3}
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  />
                ) : (
                  <Typography variant="body2" color="muted">
                    {formData.bio}
                  </Typography>
                )}
              </div>

              <div>
                <Typography variant="subtitle2" className="mb-1">
                  Location
                </Typography>
                {isEditing ? (
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                ) : (
                  <Typography variant="body2" color="muted">
                    📍 {formData.location}
                  </Typography>
                )}
              </div>

              <div>
                <Typography variant="subtitle2" className="mb-1">
                  Website
                </Typography>
                {isEditing ? (
                  <input
                    type="url"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                ) : (
                  <Typography variant="body2" color="muted">
                    🔗 {formData.website}
                  </Typography>
                )}
              </div>
            </CardContent>
            {isEditing && (
              <CardFooter className="gap-2">
                <Button onClick={() => setIsEditing(false)}>Save Changes</Button>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </CardFooter>
            )}
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skills & Expertise</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Tag key={skill} variant="primary">
                    {skill}
                  </Tag>
                ))}
                {isEditing && (
                  <Button variant="outline" size="sm">
                    + Add Skill
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <Typography variant="h4" className="mb-1">
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" color="muted">
                    {stat.label}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" fullWidth size="sm">
                Change Password
              </Button>
              <Button variant="outline" fullWidth size="sm">
                Privacy Settings
              </Button>
              <Button variant="outline" fullWidth size="sm">
                Download Data
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
