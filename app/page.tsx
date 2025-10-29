import Link from 'next/link'
import { Button } from '@/src/components/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/src/components/Card'
import { Typography } from '@/src/components/Typography'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <Typography variant="h1" className="mb-4">
            Event Management Platform
          </Typography>
          <Typography variant="body1" color="muted" className="mb-8">
            Streamline your events, manage your calendar, and collaborate with your team
          </Typography>
          <div className="flex gap-4 justify-center">
            <Link href="/onboarding">
              <Button size="lg">Get Started</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Calendar Dashboard</CardTitle>
              <CardDescription>
                View and manage all your events in one place
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="body2" color="muted">
                Keep track of upcoming meetings, workshops, and important dates with an intuitive calendar interface.
              </Typography>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Event Management</CardTitle>
              <CardDescription>
                Create and organize events effortlessly
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="body2" color="muted">
                Add event details, manage attendees, and track event status from planning to completion.
              </Typography>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Team Collaboration</CardTitle>
              <CardDescription>
                Stay connected with your team
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="body2" color="muted">
                Share updates, receive notifications, and collaborate seamlessly with team members.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
