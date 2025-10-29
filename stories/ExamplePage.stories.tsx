import type { Meta, StoryObj } from '@storybook/react'
import {
  AppShell,
  AppShellHeader,
  AppShellNavbar,
  AppShellSidebar,
  AppShellMain,
  AppShellFooter,
  AppShellBody,
} from '../src/components/AppShell'
import { Button } from '../src/components/Button'
import { IconButton } from '../src/components/IconButton'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../src/components/Card'
import { Tag } from '../src/components/Tag'
import { Avatar, AvatarGroup } from '../src/components/Avatar'
import { GradientBadge } from '../src/components/GradientBadge'
import { Typography } from '../src/components/Typography'

const meta: Meta = {
  title: 'Examples/Complete Page',
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta
type Story = StoryObj

export const DashboardExample: Story = {
  render: () => (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg" />
            <Typography variant="h5" as="div">UI Kit Dashboard</Typography>
          </div>
          <div className="flex gap-3 items-center">
            <IconButton
              variant="ghost"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
              }
              ariaLabel="Notifications"
              size="sm"
            />
            <Avatar
              size="sm"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
            />
          </div>
        </AppShellNavbar>
      </AppShellHeader>

      <AppShellBody>
        <AppShellSidebar width="md">
          <nav className="p-4 space-y-1">
            <Button variant="primary" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              Dashboard
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM6 8a2 2 0 11-4 0 2 2 0 014 0zM1.49 15.326a.78.78 0 01-.358-.442 3 3 0 014.308-3.516 6.484 6.484 0 00-1.905 3.959c-.023.222-.014.442.025.654a4.97 4.97 0 01-2.07-.655zM16.44 15.98a4.97 4.97 0 002.07-.654.78.78 0 00.357-.442 3 3 0 00-4.308-3.517 6.484 6.484 0 011.907 3.96 2.32 2.32 0 01-.026.654zM18 8a2 2 0 11-4 0 2 2 0 014 0zM5.304 16.19a.844.844 0 01-.277-.71 5 5 0 019.947 0 .843.843 0 01-.277.71A6.975 6.975 0 0110 18a6.974 6.974 0 01-4.696-1.81z" />
              </svg>
              Team
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
              </svg>
              Projects
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Analytics
            </Button>
          </nav>
        </AppShellSidebar>

        <AppShellMain withContainer>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <Typography variant="h2">Welcome back, John!</Typography>
                <Typography variant="body2" color="muted" className="mt-1">
                  Here's what's happening with your projects today.
                </Typography>
              </div>
              <Button leftIcon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                </svg>
              }>
                New Project
              </Button>
            </div>

            <div className="flex gap-2">
              <GradientBadge gradient="gold" icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
                </svg>
              }>
                Premium Member
              </GradientBadge>
              <GradientBadge gradient="fire" animated>Hot</GradientBadge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card variant="elevated">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <Typography variant="caption" color="muted">Total Projects</Typography>
                      <Typography variant="h3" className="mt-2">24</Typography>
                      <Typography variant="caption" className="text-green-600 mt-1">
                        +12% from last month
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-blue-600">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <Typography variant="caption" color="muted">Team Members</Typography>
                      <Typography variant="h3" className="mt-2">42</Typography>
                      <Typography variant="caption" className="text-green-600 mt-1">
                        +4 new this week
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-purple-600">
                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM6 8a2 2 0 11-4 0 2 2 0 014 0zM1.49 15.326a.78.78 0 01-.358-.442 3 3 0 014.308-3.516 6.484 6.484 0 00-1.905 3.959c-.023.222-.014.442.025.654a4.97 4.97 0 01-2.07-.655zM16.44 15.98a4.97 4.97 0 002.07-.654.78.78 0 00.357-.442 3 3 0 00-4.308-3.517 6.484 6.484 0 011.907 3.96 2.32 2.32 0 01-.026.654zM18 8a2 2 0 11-4 0 2 2 0 014 0zM5.304 16.19a.844.844 0 01-.277-.71 5 5 0 019.947 0 .843.843 0 01-.277.71A6.975 6.975 0 0110 18a6.974 6.974 0 01-4.696-1.81z" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card variant="elevated">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <Typography variant="caption" color="muted">Completed Tasks</Typography>
                      <Typography variant="h3" className="mt-2">187</Typography>
                      <Typography variant="caption" className="text-green-600 mt-1">
                        +24% from last month
                      </Typography>
                    </div>
                    <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-green-600">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Recent Projects</CardTitle>
                  <CardDescription>Your most recently updated projects</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'E-commerce Platform', status: 'active', progress: 75, members: 8 },
                    { name: 'Mobile App Redesign', status: 'review', progress: 90, members: 5 },
                    { name: 'Marketing Website', status: 'active', progress: 45, members: 3 },
                  ].map((project, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Typography variant="subtitle2">{project.name}</Typography>
                          <Tag size="sm" variant={project.status === 'active' ? 'success' : 'warning'}>
                            {project.status}
                          </Tag>
                        </div>
                        <div className="mt-2 flex items-center gap-3">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <Typography variant="caption" color="muted">
                            {project.progress}%
                          </Typography>
                        </div>
                      </div>
                      <AvatarGroup max={3} size="sm" className="ml-4">
                        {Array.from({ length: project.members }).map((_, j) => (
                          <Avatar key={j} alt={`Member ${j + 1}`} size="sm" />
                        ))}
                      </AvatarGroup>
                    </div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Button variant="link" size="sm">View all projects →</Button>
                </CardFooter>
              </Card>

              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Team Activity</CardTitle>
                  <CardDescription>Latest updates from your team</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'Sarah Wilson', action: 'completed', task: 'Homepage Design', time: '2 hours ago' },
                    { name: 'Mike Johnson', action: 'commented on', task: 'API Integration', time: '4 hours ago' },
                    { name: 'Emily Davis', action: 'created', task: 'User Testing Plan', time: '6 hours ago' },
                  ].map((activity, i) => (
                    <div key={i} className="flex gap-3">
                      <Avatar 
                        size="sm" 
                        alt={activity.name}
                        src={`https://images.unsplash.com/photo-${1470000000000 + i * 10000000}?w=100&h=100&fit=crop`}
                      />
                      <div className="flex-1">
                        <Typography variant="body2">
                          <span className="font-medium">{activity.name}</span> {activity.action}{' '}
                          <span className="font-medium">{activity.task}</span>
                        </Typography>
                        <Typography variant="caption" color="muted">{activity.time}</Typography>
                      </div>
                    </div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Button variant="link" size="sm">View all activity →</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </AppShellMain>
      </AppShellBody>

      <AppShellFooter>
        <div className="flex justify-between items-center">
          <Typography variant="body2" color="muted">
            © 2024 UI Kit. Built with React, TypeScript, and Tailwind CSS.
          </Typography>
          <div className="flex gap-4">
            <Button variant="link" size="sm">Documentation</Button>
            <Button variant="link" size="sm">Support</Button>
            <Button variant="link" size="sm">Privacy</Button>
          </div>
        </div>
      </AppShellFooter>
    </AppShell>
  ),
}
