'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/src/components/Button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/src/components/Card'
import { Typography } from '@/src/components/Typography'
import { Tag } from '@/src/components/Tag'

const steps = [
  {
    id: 1,
    title: 'Welcome',
    description: 'Tell us about yourself',
    fields: ['name', 'role', 'organization'],
  },
  {
    id: 2,
    title: 'Preferences',
    description: 'Customize your experience',
    fields: ['timezone', 'notifications', 'theme'],
  },
  {
    id: 3,
    title: 'Team Setup',
    description: 'Invite your team members',
    fields: ['team-members'],
  },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    organization: '',
    timezone: 'UTC',
    notifications: true,
    theme: 'light',
  })

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      router.push('/dashboard')
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const currentStepData = steps[currentStep]

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2 mb-8">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="flex items-center gap-2"
          >
            <Tag
              variant={index === currentStep ? 'primary' : index < currentStep ? 'success' : 'default'}
              size="sm"
            >
              {index + 1}
            </Tag>
            {index < steps.length - 1 && (
              <div className="w-12 h-0.5 bg-gray-300" />
            )}
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{currentStepData.title}</CardTitle>
          <Typography variant="body2" color="muted">
            {currentStepData.description}
          </Typography>
        </CardHeader>
        <CardContent>
          {currentStep === 0 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Sarah Johnson"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-medium mb-1">
                  Role
                </label>
                <input
                  id="role"
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Product Designer"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="organization" className="block text-sm font-medium mb-1">
                  Organization
                </label>
                <input
                  id="organization"
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Acme Inc."
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                />
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="timezone" className="block text-sm font-medium mb-1">
                  Timezone
                </label>
                <select
                  id="timezone"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.timezone}
                  onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time</option>
                  <option value="America/Chicago">Central Time</option>
                  <option value="America/Los_Angeles">Pacific Time</option>
                  <option value="Europe/London">London</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="notifications"
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  checked={formData.notifications}
                  onChange={(e) => setFormData({ ...formData, notifications: e.target.checked })}
                />
                <label htmlFor="notifications" className="text-sm font-medium">
                  Enable email notifications
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Theme Preference
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="theme"
                      value="light"
                      checked={formData.theme === 'light'}
                      onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Light</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="theme"
                      value="dark"
                      checked={formData.theme === 'dark'}
                      onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Dark</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="theme"
                      value="auto"
                      checked={formData.theme === 'auto'}
                      onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="text-sm">Auto</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <Typography variant="body2" color="muted">
                Invite team members to collaborate on events and projects. You can skip this step and add them later.
              </Typography>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">
                  Email Address
                </label>
                <div className="flex gap-2">
                  <input
                    id="email"
                    type="email"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="colleague@example.com"
                  />
                  <Button variant="outline">Add</Button>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg text-center">
                <Typography variant="body2" color="muted">
                  No team members added yet
                </Typography>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            Back
          </Button>
          <Button onClick={handleNext}>
            {currentStep === steps.length - 1 ? 'Complete Setup' : 'Continue'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
