import Link from 'next/link'
import { Button } from '@/src/components/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/Card'
import { Typography } from '@/src/components/Typography'
import { Tag } from '@/src/components/Tag'
import { placeholderEvents } from '@/src/utils/placeholder-data'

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

function getCategoryColor(category: string) {
  const colors: Record<string, string> = {
    Meeting: 'bg-blue-100 text-blue-700',
    Standup: 'bg-green-100 text-green-700',
    Presentation: 'bg-purple-100 text-purple-700',
    Workshop: 'bg-orange-100 text-orange-700',
    Planning: 'bg-pink-100 text-pink-700',
  }
  return colors[category] || 'bg-gray-100 text-gray-700'
}

export default function EventsListPage() {
  const groupedEvents = {
    upcoming: placeholderEvents.filter((e) => e.status === 'upcoming'),
    ongoing: placeholderEvents.filter((e) => e.status === 'ongoing'),
    completed: placeholderEvents.filter((e) => e.status === 'completed'),
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Typography variant="h2" className="mb-1">
            Events
          </Typography>
          <Typography variant="body2" color="muted">
            Manage and organize all your events
          </Typography>
        </div>
        <Button>Create New Event</Button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Button variant="primary" size="sm">
          All Events
        </Button>
        <Button variant="outline" size="sm">
          Upcoming
        </Button>
        <Button variant="outline" size="sm">
          Past
        </Button>
        <Button variant="outline" size="sm">
          Cancelled
        </Button>
      </div>

      {Object.entries(groupedEvents).map(([status, events]) => (
        events.length > 0 && (
          <div key={status}>
            <Typography variant="h5" className="mb-4 capitalize">
              {status} Events
            </Typography>
            <div className="grid gap-4 md:grid-cols-2">
              {events.map((event) => (
                <Link key={event.id} href={`/events/${event.id}`}>
                  <Card variant="elevated" className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="flex-1">{event.title}</CardTitle>
                        <Tag size="sm" variant={getStatusVariant(event.status)}>
                          {event.status}
                        </Tag>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Typography variant="body2" color="muted">
                        {event.description}
                      </Typography>
                      
                      <div className="flex flex-wrap gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(event.category)}`}>
                          {event.category}
                        </span>
                      </div>

                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <span>📅</span>
                          <span>{new Date(event.date).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span>🕐</span>
                          <span>{event.startTime} - {event.endTime}</span>
                        </div>
                        {event.location && (
                          <div className="flex items-center gap-2">
                            <span>📍</span>
                            <span>{event.location}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <span>👥</span>
                          <span>{event.attendees} attendees</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  )
}
