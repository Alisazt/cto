import Link from 'next/link'
import { Button } from '@/src/components/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/Card'
import { Typography } from '@/src/components/Typography'
import { Tag } from '@/src/components/Tag'
import { placeholderCalendarEvents, placeholderEvents } from '@/src/utils/placeholder-data'

function getStatusVariant(status: string) {
  switch (status) {
    case 'upcoming':
      return 'primary'
    case 'ongoing':
      return 'success'
    case 'completed':
      return 'default'
    case 'cancelled':
      return 'destructive'
    default:
      return 'default'
  }
}

export default function DashboardPage() {
  const upcomingEvents = placeholderEvents.filter((e) => e.status === 'upcoming').slice(0, 3)
  const todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Typography variant="h2" className="mb-1">
            Calendar Dashboard
          </Typography>
          <Typography variant="body2" color="muted">
            {todayDate}
          </Typography>
        </div>
        <Link href="/events">
          <Button>Create Event</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <Typography variant="h3" className="mb-1">
              {placeholderEvents.length}
            </Typography>
            <Typography variant="caption" color="muted">
              Total Events
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Typography variant="h3" className="mb-1">
              {placeholderEvents.filter((e) => e.status === 'upcoming').length}
            </Typography>
            <Typography variant="caption" color="muted">
              Upcoming Events
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Typography variant="h3" className="mb-1">
              {placeholderEvents.reduce((sum, e) => sum + e.attendees, 0)}
            </Typography>
            <Typography variant="caption" color="muted">
              Total Attendees
            </Typography>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <Link key={event.id} href={`/events/${event.id}`}>
                    <div className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Typography variant="subtitle1">{event.title}</Typography>
                            <Tag size="sm" variant={getStatusVariant(event.status)}>
                              {event.status}
                            </Tag>
                          </div>
                          <Typography variant="body2" color="muted" className="mb-2">
                            {event.description}
                          </Typography>
                          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                            <span>📅 {event.date}</span>
                            <span>🕐 {event.startTime} - {event.endTime}</span>
                            <span>👥 {event.attendees} attendees</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              {upcomingEvents.length === 0 && (
                <div className="text-center py-8">
                  <Typography variant="body2" color="muted">
                    No upcoming events
                  </Typography>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {placeholderCalendarEvents.map((day) => (
                  <div key={day.date} className="border-l-4 border-blue-500 pl-3">
                    <Typography variant="subtitle2" className="mb-1">
                      {new Date(day.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Typography>
                    {day.events.map((event) => (
                      <Typography key={event.id} variant="body2" color="muted" className="mb-1">
                        {event.title}
                      </Typography>
                    ))}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
