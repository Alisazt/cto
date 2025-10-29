export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  bio?: string
  role: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  startTime: string
  endTime: string
  location?: string
  attendees: number
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
  category: string
}

export interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  timestamp: string
  read: boolean
}

export const placeholderUser: User = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  bio: 'Product designer passionate about creating delightful user experiences.',
  role: 'Product Designer',
}

export const placeholderEvents: Event[] = [
  {
    id: '1',
    title: 'Product Design Review',
    description: 'Quarterly review of design system updates and component library enhancements',
    date: '2024-12-15',
    startTime: '10:00 AM',
    endTime: '11:30 AM',
    location: 'Conference Room A',
    attendees: 8,
    status: 'upcoming',
    category: 'Meeting',
  },
  {
    id: '2',
    title: 'Team Standup',
    description: 'Daily sync with the development team',
    date: '2024-12-10',
    startTime: '9:00 AM',
    endTime: '9:30 AM',
    location: 'Virtual',
    attendees: 12,
    status: 'ongoing',
    category: 'Standup',
  },
  {
    id: '3',
    title: 'Client Presentation',
    description: 'Present the new dashboard designs to stakeholders',
    date: '2024-12-20',
    startTime: '2:00 PM',
    endTime: '3:30 PM',
    location: 'Virtual',
    attendees: 6,
    status: 'upcoming',
    category: 'Presentation',
  },
  {
    id: '4',
    title: 'Workshop: Accessibility Best Practices',
    description: 'Learn about WCAG guidelines and inclusive design principles',
    date: '2024-12-18',
    startTime: '1:00 PM',
    endTime: '4:00 PM',
    location: 'Training Room',
    attendees: 15,
    status: 'upcoming',
    category: 'Workshop',
  },
  {
    id: '5',
    title: 'Sprint Planning',
    description: 'Plan tasks and stories for the next two-week sprint',
    date: '2024-12-12',
    startTime: '10:00 AM',
    endTime: '12:00 PM',
    location: 'Conference Room B',
    attendees: 10,
    status: 'upcoming',
    category: 'Planning',
  },
]

export const placeholderNotifications: Notification[] = [
  {
    id: '1',
    type: 'info',
    title: 'New Event Added',
    message: 'You have been invited to Product Design Review on Dec 15',
    timestamp: '2024-12-08T10:30:00Z',
    read: false,
  },
  {
    id: '2',
    type: 'success',
    title: 'Profile Updated',
    message: 'Your profile information has been successfully updated',
    timestamp: '2024-12-07T14:20:00Z',
    read: false,
  },
  {
    id: '3',
    type: 'warning',
    title: 'Event Starting Soon',
    message: 'Team Standup starts in 15 minutes',
    timestamp: '2024-12-10T08:45:00Z',
    read: true,
  },
  {
    id: '4',
    type: 'info',
    title: 'Event Rescheduled',
    message: 'Client Presentation has been moved to 2:00 PM',
    timestamp: '2024-12-06T16:00:00Z',
    read: true,
  },
]

export const placeholderCalendarEvents = [
  {
    date: '2024-12-10',
    events: [placeholderEvents[1]],
  },
  {
    date: '2024-12-12',
    events: [placeholderEvents[4]],
  },
  {
    date: '2024-12-15',
    events: [placeholderEvents[0]],
  },
  {
    date: '2024-12-18',
    events: [placeholderEvents[3]],
  },
  {
    date: '2024-12-20',
    events: [placeholderEvents[2]],
  },
]
