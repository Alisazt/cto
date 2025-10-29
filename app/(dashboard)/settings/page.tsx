'use client'

import { useState } from 'react'
import { Button } from '@/src/components/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/src/components/Card'
import { Typography } from '@/src/components/Typography'
import { Tag } from '@/src/components/Tag'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
    eventReminders: true,
    publicProfile: true,
    showEmail: false,
    allowMessaging: true,
    timezone: 'America/Los_Angeles',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    language: 'en',
  })

  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'privacy' | 'appearance'>('general')

  return (
    <div className="space-y-6">
      <div>
        <Typography variant="h2" className="mb-1">
          Settings
        </Typography>
        <Typography variant="body2" color="muted">
          Manage your account preferences and settings
        </Typography>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Button
          variant={activeTab === 'general' ? 'primary' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('general')}
        >
          General
        </Button>
        <Button
          variant={activeTab === 'notifications' ? 'primary' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </Button>
        <Button
          variant={activeTab === 'privacy' ? 'primary' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('privacy')}
        >
          Privacy
        </Button>
        <Button
          variant={activeTab === 'appearance' ? 'primary' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('appearance')}
        >
          Appearance
        </Button>
      </div>

      <div className="grid gap-6 max-w-4xl">
        {activeTab === 'general' && (
          <>
            <Card>
              <CardHeader>
                <CardTitle>Regional Settings</CardTitle>
                <CardDescription>
                  Customize your timezone and date/time formats
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="timezone" className="block text-sm font-medium mb-1">
                    Timezone
                  </label>
                  <select
                    id="timezone"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={settings.timezone}
                    onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="Europe/London">London (GMT)</option>
                    <option value="Europe/Paris">Central European Time (CET)</option>
                    <option value="Asia/Tokyo">Tokyo (JST)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="dateFormat" className="block text-sm font-medium mb-1">
                    Date Format
                  </label>
                  <select
                    id="dateFormat"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={settings.dateFormat}
                    onChange={(e) => setSettings({ ...settings, dateFormat: e.target.value })}
                  >
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="timeFormat" className="block text-sm font-medium mb-1">
                    Time Format
                  </label>
                  <select
                    id="timeFormat"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={settings.timeFormat}
                    onChange={(e) => setSettings({ ...settings, timeFormat: e.target.value })}
                  >
                    <option value="12h">12-hour (3:00 PM)</option>
                    <option value="24h">24-hour (15:00)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="language" className="block text-sm font-medium mb-1">
                    Language
                  </label>
                  <select
                    id="language"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={settings.language}
                    onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                    <option value="ja">日本語</option>
                  </select>
                </div>
              </CardContent>
              <CardFooter>
                <Button>Save Changes</Button>
              </CardFooter>
            </Card>
          </>
        )}

        {activeTab === 'notifications' && (
          <>
            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>
                  Choose what emails you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="subtitle2">Event Reminders</Typography>
                    <Typography variant="body2" color="muted">
                      Receive reminders for upcoming events
                    </Typography>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings.eventReminders}
                      onChange={(e) => setSettings({ ...settings, eventReminders: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="subtitle2">Weekly Digest</Typography>
                    <Typography variant="body2" color="muted">
                      Get a weekly summary of your events
                    </Typography>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings.weeklyDigest}
                      onChange={(e) => setSettings({ ...settings, weeklyDigest: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="subtitle2">Email Notifications</Typography>
                    <Typography variant="body2" color="muted">
                      Receive all email notifications
                    </Typography>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings.emailNotifications}
                      onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Push Notifications</CardTitle>
                <CardDescription>
                  Manage your browser push notifications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="subtitle2">Enable Push Notifications</Typography>
                    <Typography variant="body2" color="muted">
                      Get real-time updates in your browser
                    </Typography>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings.pushNotifications}
                      onChange={(e) => setSettings({ ...settings, pushNotifications: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'privacy' && (
          <>
            <Card>
              <CardHeader>
                <CardTitle>Profile Visibility</CardTitle>
                <CardDescription>
                  Control who can see your profile information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="subtitle2">Public Profile</Typography>
                    <Typography variant="body2" color="muted">
                      Make your profile visible to everyone
                    </Typography>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings.publicProfile}
                      onChange={(e) => setSettings({ ...settings, publicProfile: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="subtitle2">Show Email Address</Typography>
                    <Typography variant="body2" color="muted">
                      Display your email on your profile
                    </Typography>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings.showEmail}
                      onChange={(e) => setSettings({ ...settings, showEmail: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Typography variant="subtitle2">Allow Messaging</Typography>
                    <Typography variant="body2" color="muted">
                      Let other users send you messages
                    </Typography>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={settings.allowMessaging}
                      onChange={(e) => setSettings({ ...settings, allowMessaging: e.target.checked })}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data & Privacy</CardTitle>
                <CardDescription>
                  Manage your personal data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" fullWidth>
                  Download Your Data
                </Button>
                <Button variant="outline" fullWidth>
                  Request Data Deletion
                </Button>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'appearance' && (
          <Card>
            <CardHeader>
              <CardTitle>Theme & Display</CardTitle>
              <CardDescription>
                Customize how the app looks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Typography variant="subtitle2" className="mb-2">
                  Color Theme
                </Typography>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="theme"
                      value="light"
                      defaultChecked
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Light</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="theme"
                      value="dark"
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Dark</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="theme"
                      value="auto"
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Auto</span>
                  </label>
                </div>
              </div>

              <div>
                <Typography variant="subtitle2" className="mb-2">
                  Accent Color
                </Typography>
                <div className="flex gap-2">
                  {['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500'].map((color) => (
                    <button
                      key={color}
                      className={`w-10 h-10 rounded-full ${color} hover:ring-2 ring-offset-2`}
                      aria-label="Select color"
                    />
                  ))}
                </div>
              </div>

              <div>
                <Typography variant="subtitle2" className="mb-2">
                  Display Density
                </Typography>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="density"
                      value="comfortable"
                      defaultChecked
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Comfortable</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="density"
                      value="compact"
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Compact</span>
                  </label>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  )
}
