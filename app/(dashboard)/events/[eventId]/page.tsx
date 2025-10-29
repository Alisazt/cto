import Link from 'next/link'
import { Button } from '@/src/components/Button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/src/components/Card'
import { Typography } from '@/src/components/Typography'
import { Tag } from '@/src/components/Tag'
import { Avatar, AvatarGroup } from '@/src/components/Avatar'
import { GradientBadge } from '@/src/components/GradientBadge'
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

const mockAttendees = [
  { id: '1', name: 'Alice Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
  { id: '2', name: 'Bob Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
  { id: '3', name: 'Carol White', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol' },
  { id: '4', name: 'David Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David' },
]

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ eventId: string }>
}) {
  const { eventId } = await params
  const event = placeholderEvents.find((e) => e.id === eventId)

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Typography variant="h3" className="mb-4">
          Event Not Found
        </Typography>
        <Typography variant="body1" color="muted" className="mb-6">
          The event you&apos;re looking for doesn&apos;t exist or has been removed.
        </Typography>
        <Link href="/events">
          <Button>Back to Events</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/events">
          <Button variant="ghost" size="sm">
            ← Back
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4 mb-2">
                <Typography variant="h3" className="flex-1">
                  {event.title}
                </Typography>
                <Tag variant={getStatusVariant(event.status)}>
                  {event.status}
                </Tag>
              </div>
              <div className="flex flex-wrap gap-2">
                <GradientBadge gradient="ocean" size="sm">
                  {event.category}
                </GradientBadge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Typography variant="subtitle1" className="mb-2">
                  Description
                </Typography>
                <Typography variant="body1" color="muted">
                  {event.description}
                </Typography>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Typography variant="subtitle2" className="mb-1">
                    Date
                  </Typography>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span>📅</span>
                    <Typography variant="body2">
                      {new Date(event.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </Typography>
                  </div>
                </div>

                <div>
                  <Typography variant="subtitle2" className="mb-1">
                    Time
                  </Typography>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span>🕐</span>
                    <Typography variant="body2">
                      {event.startTime} - {event.endTime}
                    </Typography>
                  </div>
                </div>

                {event.location && (
                  <div>
                    <Typography variant="subtitle2" className="mb-1">
                      Location
                    </Typography>
                    <div className="flex items-center gap-2 text-gray-700">
                      <span>📍</span>
                      <Typography variant="body2">{event.location}</Typography>
                    </div>
                  </div>
                )}

                <div>
                  <Typography variant="subtitle2" className="mb-1">
                    Attendees
                  </Typography>
                  <div className="flex items-center gap-2 text-gray-700">
                    <span>👥</span>
                    <Typography variant="body2">
                      {event.attendees} people attending
                    </Typography>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button>Edit Event</Button>
              <Button variant="outline">Cancel Event</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Event Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Typography variant="body2" color="muted">
                Add notes or important information about this event...
              </Typography>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Attendees ({event.attendees})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <AvatarGroup size="md" max={4}>
                {mockAttendees.map((attendee) => (
                  <Avatar
                    key={attendee.id}
                    src={attendee.avatar}
                    alt={attendee.name}
                  />
                ))}
              </AvatarGroup>

              <div className="space-y-3">
                {mockAttendees.slice(0, 3).map((attendee) => (
                  <div key={attendee.id} className="flex items-center gap-3">
                    <Avatar size="sm" src={attendee.avatar} alt={attendee.name} />
                    <Typography variant="body2">{attendee.name}</Typography>
                  </div>
                ))}
              </div>

              <Button variant="outline" fullWidth size="sm">
                View All Attendees
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" fullWidth size="sm">
                Share Event
              </Button>
              <Button variant="outline" fullWidth size="sm">
                Export to Calendar
              </Button>
              <Button variant="outline" fullWidth size="sm">
                Send Reminder
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
