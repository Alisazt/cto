# App Router Structure

This document describes the Next.js App Router implementation for the Event Management Platform.

## Route Structure

### Landing Page
- **Path**: `/`
- **Type**: Public
- **Features**: Marketing homepage with CTAs to onboarding and dashboard

### Onboarding (Route Group)
- **Route Group**: `(onboarding)`
- **Layout**: Centered layout with gradient background
- **Routes**:
  - `/onboarding` - Multi-step onboarding flow with form validation
    - Step 1: Personal information (name, role, organization)
    - Step 2: Preferences (timezone, notifications, theme)
    - Step 3: Team setup (invite team members)

### Dashboard (Route Group)
- **Route Group**: `(dashboard)`
- **Layout**: AppShell with sidebar navigation and header
- **Navigation Items**: Dashboard, Events, Profile, Inbox, Settings

#### Dashboard Routes

1. **Calendar Dashboard** (`/dashboard`)
   - Server component displaying calendar overview
   - Event statistics cards
   - Upcoming events list
   - Calendar sidebar with quick date navigation

2. **Events List** (`/events`)
   - Server component with event filtering
   - Events grouped by status (upcoming, ongoing, completed)
   - Card-based layout with event details
   - Links to individual event pages

3. **Event Detail** (`/events/[eventId]`)
   - Dynamic route for individual events
   - Server component with async params
   - Event information, attendees, and actions
   - Edit and cancel event buttons
   - Attendee list with avatars
   - Quick actions sidebar

4. **Profile** (`/profile`)
   - Client component with edit mode
   - User information (name, email, role, bio, location)
   - Skills & expertise tags
   - Statistics display
   - Account settings shortcuts

5. **Inbox/Notifications** (`/inbox`)
   - Client component with interactive features
   - Filter by all/unread notifications
   - Notification types: info, success, warning, error
   - Mark as read functionality
   - Timestamp formatting

6. **Settings** (`/settings`)
   - Client component with tabbed interface
   - Tabs: General, Notifications, Privacy, Appearance
   - Regional settings (timezone, date/time format, language)
   - Email and push notification preferences
   - Privacy controls
   - Theme customization

## Component Architecture

### Layouts
- **Root Layout** (`app/layout.tsx`): Minimal wrapper with global styles
- **Onboarding Layout**: Centered content with branded header
- **Dashboard Layout**: AppShell with sidebar and header navigation

### Navigation Components
- **MainNav** (`src/components/navigation/MainNav.tsx`): Sidebar navigation with active states
- **UserMenu** (`src/components/navigation/UserMenu.tsx`): Header user menu with avatar and notifications

### Data Strategy
- Server components for static/cacheable content (dashboard, events list)
- Client components for interactive features (profile editing, settings)
- Placeholder data utility (`src/utils/placeholder-data.ts`) for development

## Responsive Design

All pages are built with mobile-first responsive design:
- Tailwind CSS breakpoints (sm, md, lg, xl)
- Flexible grid layouts
- Collapsible navigation on mobile
- Stacked layouts for smaller screens
- Responsive typography and spacing

## Typography & Spacing

Following the design system guidelines:
- Typography component for consistent text styling
- Spacing utilities from `src/utils/spacing.ts`
- Card components for content grouping
- Button variants for different actions

## Navigation Flow

```
/ (Home)
├── /onboarding → /dashboard (on completion)
└── /dashboard
    ├── /events
    │   └── /events/[eventId]
    ├── /profile
    ├── /inbox
    └── /settings
```

## Key Features

1. **Route Groups**: Organize routes without affecting URL structure
2. **Nested Layouts**: Shared layouts for authenticated vs. onboarding flows
3. **Server Components**: Default for better performance
4. **Client Components**: Used only where interactivity is needed
5. **Dynamic Routes**: Event detail pages with async params
6. **Type Safety**: Full TypeScript support with strict mode
7. **UI Kit Integration**: Consistent use of design system components

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Type check
npm run type-check
```

## Future Enhancements

- Add authentication and protected routes
- Implement real API integration
- Add loading and error states
- Implement optimistic UI updates
- Add route middleware for auth
- Implement search functionality
- Add pagination for events list
- Create event creation/edit forms
