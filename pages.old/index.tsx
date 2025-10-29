import { Button } from '../src/components/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../src/components/Card'
import { Tag } from '../src/components/Tag'
import { Avatar } from '../src/components/Avatar'
import { GradientBadge } from '../src/components/GradientBadge'
import { Typography } from '../src/components/Typography'
import {
  AppShell,
  AppShellHeader,
  AppShellNavbar,
  AppShellMain,
  AppShellFooter,
} from '../src/components/AppShell'

export default function Home() {
  return (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <Typography variant="h5" as="div">UI Kit Demo</Typography>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">Components</Button>
            <Button variant="ghost" size="sm">Documentation</Button>
            <Button size="sm">Get Started</Button>
          </div>
        </AppShellNavbar>
      </AppShellHeader>

      <AppShellMain>
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center py-12">
            <GradientBadge gradient="primary" className="mb-4">v1.0.0</GradientBadge>
            <Typography variant="h1">UI Kit Primitives</Typography>
            <Typography variant="subtitle1" color="muted" className="mt-4 max-w-2xl mx-auto">
              A comprehensive collection of reusable UI components built with React, TypeScript, and Tailwind CSS. 
              Fully typed, beautifully designed, and ready to use.
            </Typography>
            <div className="flex gap-4 justify-center mt-8">
              <Button size="lg">View Components</Button>
              <Button variant="outline" size="lg">Read Docs</Button>
            </div>
          </div>

          <section>
            <Typography variant="h2" className="mb-6">Components Showcase</Typography>
            
            <div className="space-y-8">
              <div>
                <Typography variant="h4" className="mb-3">Buttons</Typography>
                <div className="flex flex-wrap gap-2">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
              </div>

              <div>
                <Typography variant="h4" className="mb-3">Tags & Badges</Typography>
                <div className="flex flex-wrap gap-2">
                  <Tag variant="primary">Primary</Tag>
                  <Tag variant="success">Success</Tag>
                  <Tag variant="warning">Warning</Tag>
                  <Tag variant="destructive">Error</Tag>
                  <GradientBadge gradient="gold">Premium</GradientBadge>
                  <GradientBadge gradient="sunset">Featured</GradientBadge>
                  <GradientBadge gradient="ocean">New</GradientBadge>
                </div>
              </div>

              <div>
                <Typography variant="h4" className="mb-3">Cards</Typography>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card variant="elevated">
                    <CardHeader>
                      <CardTitle>Feature Card</CardTitle>
                      <CardDescription>A beautiful card component</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Typography variant="body2">
                        Cards can contain any content and support multiple variants.
                      </Typography>
                    </CardContent>
                  </Card>
                  <Card variant="outlined">
                    <CardHeader>
                      <CardTitle>Outlined Style</CardTitle>
                      <CardDescription>With a border</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Typography variant="body2">
                        Perfect for creating visual hierarchy in your layouts.
                      </Typography>
                    </CardContent>
                  </Card>
                  <Card variant="filled">
                    <CardHeader>
                      <CardTitle>Filled Style</CardTitle>
                      <CardDescription>With background</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Typography variant="body2">
                        Great for secondary content areas.
                      </Typography>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <Typography variant="h4" className="mb-3">Avatars</Typography>
                <div className="flex gap-4 items-center">
                  <Avatar size="xs" alt="User 1" />
                  <Avatar size="sm" alt="User 2" />
                  <Avatar size="md" alt="User 3" />
                  <Avatar size="lg" alt="User 4" />
                  <Avatar size="xl" alt="User 5" />
                </div>
              </div>

              <div>
                <Typography variant="h4" className="mb-3">Typography</Typography>
                <div className="space-y-2">
                  <Typography variant="h1">Heading 1</Typography>
                  <Typography variant="h2">Heading 2</Typography>
                  <Typography variant="h3">Heading 3</Typography>
                  <Typography variant="body1">Body 1 - Regular text content</Typography>
                  <Typography variant="body2">Body 2 - Smaller text content</Typography>
                  <Typography variant="caption" color="muted">Caption - Helper text</Typography>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-12 text-center">
            <Typography variant="h2" className="text-white">Ready to get started?</Typography>
            <Typography variant="body1" className="text-white/90 mt-4">
              Explore our Storybook documentation to see all components in action.
            </Typography>
            <Button size="lg" variant="secondary" className="mt-6">
              View Storybook
            </Button>
          </section>
        </div>
      </AppShellMain>

      <AppShellFooter>
        <div className="flex justify-between items-center">
          <Typography variant="body2" color="muted">
            © 2024 UI Kit. Built with React, TypeScript, and Tailwind CSS.
          </Typography>
          <div className="flex gap-4">
            <Button variant="link" size="sm">GitHub</Button>
            <Button variant="link" size="sm">Documentation</Button>
            <Button variant="link" size="sm">Support</Button>
          </div>
        </div>
      </AppShellFooter>
    </AppShell>
  )
}
