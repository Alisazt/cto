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
import { Typography } from '../src/components/Typography'

const meta: Meta<typeof AppShell> = {
  title: 'Layout/AppShell',
  component: AppShell,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof AppShell>

export const BasicLayout: Story = {
  render: () => (
    <AppShell>
      <AppShellHeader>
        <AppShellNavbar>
          <Typography variant="h5" as="div">My App</Typography>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">Home</Button>
            <Button variant="ghost" size="sm">About</Button>
            <Button variant="ghost" size="sm">Contact</Button>
          </div>
        </AppShellNavbar>
      </AppShellHeader>
      <AppShellMain>
        <Typography variant="h1">Welcome to My App</Typography>
        <Typography variant="body1" className="mt-4">
          This is a basic layout example using the AppShell component.
        </Typography>
      </AppShellMain>
      <AppShellFooter>
        <div className="flex justify-between items-center">
          <Typography variant="body2" color="muted">© 2024 My App. All rights reserved.</Typography>
          <div className="flex gap-4">
            <Button variant="link" size="sm">Privacy</Button>
            <Button variant="link" size="sm">Terms</Button>
          </div>
        </div>
      </AppShellFooter>
    </AppShell>
  ),
}

export const WithSidebar: Story = {
  render: () => (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <Typography variant="h5" as="div">Dashboard</Typography>
          <div className="flex gap-2 items-center">
            <Button variant="ghost" size="sm">Settings</Button>
            <Button size="sm">Upgrade</Button>
          </div>
        </AppShellNavbar>
      </AppShellHeader>
      <AppShellBody>
        <AppShellSidebar width="md">
          <nav className="p-4 space-y-2">
            <Button variant="ghost" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              Home
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM6 8a2 2 0 11-4 0 2 2 0 014 0zM1.49 15.326a.78.78 0 01-.358-.442 3 3 0 014.308-3.516 6.484 6.484 0 00-1.905 3.959c-.023.222-.014.442.025.654a4.97 4.97 0 01-2.07-.655zM16.44 15.98a4.97 4.97 0 002.07-.654.78.78 0 00.357-.442 3 3 0 00-4.308-3.517 6.484 6.484 0 011.907 3.96 2.32 2.32 0 01-.026.654zM18 8a2 2 0 11-4 0 2 2 0 014 0zM5.304 16.19a.844.844 0 01-.277-.71 5 5 0 019.947 0 .843.843 0 01-.277.71A6.975 6.975 0 0110 18a6.974 6.974 0 01-4.696-1.81z" />
              </svg>
              Team
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Analytics
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-2">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
              </svg>
              Projects
            </Button>
          </nav>
        </AppShellSidebar>
        <AppShellMain withContainer>
          <Typography variant="h2">Dashboard Overview</Typography>
          <Typography variant="body1" className="mt-4">
            This layout includes a fixed header and a sidebar navigation.
          </Typography>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-lg border border-gray-200">
                <Typography variant="h6">Metric {i}</Typography>
                <Typography variant="h3" className="mt-2">1,234</Typography>
                <Typography variant="caption" color="muted">+12% from last month</Typography>
              </div>
            ))}
          </div>
        </AppShellMain>
      </AppShellBody>
    </AppShell>
  ),
}

export const WithRightSidebar: Story = {
  render: () => (
    <AppShell>
      <AppShellHeader>
        <AppShellNavbar>
          <Typography variant="h5" as="div">Content App</Typography>
        </AppShellNavbar>
      </AppShellHeader>
      <AppShellBody>
        <AppShellMain withContainer>
          <Typography variant="h2">Main Content</Typography>
          <Typography variant="body1" className="mt-4">
            This layout has a right sidebar for additional information or actions.
          </Typography>
        </AppShellMain>
        <AppShellSidebar position="right" width="sm">
          <div className="p-4">
            <Typography variant="h6">Quick Actions</Typography>
            <div className="mt-4 space-y-2">
              <Button variant="outline" size="sm" fullWidth>Action 1</Button>
              <Button variant="outline" size="sm" fullWidth>Action 2</Button>
              <Button variant="outline" size="sm" fullWidth>Action 3</Button>
            </div>
          </div>
        </AppShellSidebar>
      </AppShellBody>
    </AppShell>
  ),
}

export const MinimalHeader: Story = {
  render: () => (
    <AppShell>
      <AppShellHeader>
        <div className="py-4 flex justify-between items-center">
          <Typography variant="h4" as="div">Simple App</Typography>
          <Button size="sm">Sign In</Button>
        </div>
      </AppShellHeader>
      <AppShellMain>
        <div className="text-center max-w-2xl mx-auto">
          <Typography variant="h1">Welcome</Typography>
          <Typography variant="body1" className="mt-4">
            A minimal layout with just a header and main content area.
          </Typography>
          <div className="mt-8 flex gap-4 justify-center">
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg">Learn More</Button>
          </div>
        </div>
      </AppShellMain>
      <AppShellFooter>
        <Typography variant="caption" color="muted" className="text-center">
          Made with ❤️ by Our Team
        </Typography>
      </AppShellFooter>
    </AppShell>
  ),
}

export const FullWidthContent: Story = {
  render: () => (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <Typography variant="h5" as="div">Gallery App</Typography>
          <Button variant="ghost" size="sm">Upload</Button>
        </AppShellNavbar>
      </AppShellHeader>
      <AppShellMain withContainer={false}>
        <div className="p-0">
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="aspect-square bg-gray-200 hover:opacity-75 transition-opacity">
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 10000000}?w=400&h=400&fit=crop`}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </AppShellMain>
    </AppShell>
  ),
}
