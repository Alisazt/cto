# Integration Guide

This guide shows how to integrate the UI Kit components into your application.

## Setup

### 1. Install Dependencies

If integrating into an existing project, install these dependencies:

```bash
npm install react react-dom
npm install -D typescript @types/react @types/node
npm install -D tailwindcss@3 postcss autoprefixer
npm install class-variance-authority clsx tailwind-merge
```

### 2. Configure Tailwind CSS

Create or update `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        // Add more colors...
      },
    },
  },
  plugins: [],
}
```

### 3. Configure PostCSS

Create `postcss.config.js`:

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### 4. Import Global Styles

In your main app file (e.g., `_app.tsx` for Next.js or `main.tsx` for Vite):

```tsx
import '../src/styles/globals.css'
// or wherever your global CSS is
```

## Usage in React

### Basic Example

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from './src/components'

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Card content here</p>
        <Button onClick={() => alert('Clicked!')}>
          Click Me
        </Button>
      </CardContent>
    </Card>
  )
}
```

## Usage in Next.js

### Page Component

```tsx
// pages/dashboard.tsx
import {
  AppShell,
  AppShellHeader,
  AppShellNavbar,
  AppShellMain,
  Button,
  Card,
  Typography,
} from '../src/components'

export default function Dashboard() {
  return (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <Typography variant="h5">Dashboard</Typography>
          <Button size="sm">Sign Out</Button>
        </AppShellNavbar>
      </AppShellHeader>
      
      <AppShellMain>
        <Typography variant="h2">Welcome</Typography>
        
        <div className="grid grid-cols-3 gap-4 mt-6">
          <Card>
            <CardContent className="pt-6">
              <Typography variant="h3">24</Typography>
              <Typography variant="caption" color="muted">
                Total Projects
              </Typography>
            </CardContent>
          </Card>
          {/* More cards... */}
        </div>
      </AppShellMain>
    </AppShell>
  )
}
```

## Usage in Vite/React

### Component Example

```tsx
// src/App.tsx
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Typography,
} from './components'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <Typography variant="h1" className="mb-8">
          My Application
        </Typography>
        
        <div className="grid grid-cols-2 gap-6">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Feature 1</CardTitle>
            </CardHeader>
            <CardContent>
              <Typography variant="body1">
                Description of feature 1
              </Typography>
              <Button className="mt-4">Learn More</Button>
            </CardContent>
          </Card>
          
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Feature 2</CardTitle>
            </CardHeader>
            <CardContent>
              <Typography variant="body1">
                Description of feature 2
              </Typography>
              <Button className="mt-4">Learn More</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default App
```

## Common Patterns

### Form with Validation

```tsx
import { useState } from 'react'
import { Button, Card, CardHeader, CardTitle, CardContent, Typography } from './src/components'

function LoginForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      // Your login logic
      await login()
    } catch (err) {
      setError('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
          
          {error && (
            <Typography variant="body2" color="error">
              {error}
            </Typography>
          )}
          
          <Button
            type="submit"
            fullWidth
            isLoading={loading}
          >
            Sign In
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
```

### User Profile Card

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Avatar,
  Button,
  Tag,
  GradientBadge,
  Typography,
} from './src/components'

function UserProfile({ user }) {
  return (
    <Card variant="elevated">
      <CardHeader className="flex-row items-center gap-4">
        <Avatar
          size="xl"
          src={user.avatar}
          alt={user.name}
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <CardTitle>{user.name}</CardTitle>
            {user.isPremium && (
              <GradientBadge gradient="gold" size="sm">
                Premium
              </GradientBadge>
            )}
          </div>
          <CardDescription>{user.email}</CardDescription>
        </div>
      </CardHeader>
      
      <CardContent>
        <Typography variant="body2" color="muted" className="mb-3">
          Skills
        </Typography>
        <div className="flex flex-wrap gap-2">
          {user.skills.map(skill => (
            <Tag key={skill} variant="primary">{skill}</Tag>
          ))}
        </div>
        
        <Typography variant="body2" color="muted" className="mt-4 mb-2">
          Bio
        </Typography>
        <Typography variant="body2">
          {user.bio}
        </Typography>
      </CardContent>
      
      <CardFooter className="gap-2">
        <Button variant="outline" size="sm">Message</Button>
        <Button size="sm">Follow</Button>
      </CardFooter>
    </Card>
  )
}
```

### Data Table with Actions

```tsx
import {
  Card,
  Button,
  IconButton,
  Tag,
  Avatar,
  Typography,
} from './src/components'

function UserTable({ users }) {
  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left">
                <Typography variant="subtitle2">User</Typography>
              </th>
              <th className="px-6 py-3 text-left">
                <Typography variant="subtitle2">Status</Typography>
              </th>
              <th className="px-6 py-3 text-left">
                <Typography variant="subtitle2">Role</Typography>
              </th>
              <th className="px-6 py-3 text-right">
                <Typography variant="subtitle2">Actions</Typography>
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar size="sm" src={user.avatar} alt={user.name} />
                    <div>
                      <Typography variant="subtitle2">{user.name}</Typography>
                      <Typography variant="caption" color="muted">
                        {user.email}
                      </Typography>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Tag
                    size="sm"
                    variant={user.active ? 'success' : 'default'}
                  >
                    {user.active ? 'Active' : 'Inactive'}
                  </Tag>
                </td>
                <td className="px-6 py-4">
                  <Typography variant="body2">{user.role}</Typography>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <IconButton
                      size="sm"
                      variant="ghost"
                      icon={<EditIcon />}
                      ariaLabel="Edit user"
                    />
                    <IconButton
                      size="sm"
                      variant="ghost"
                      icon={<DeleteIcon />}
                      ariaLabel="Delete user"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
```

### Dashboard Layout

```tsx
import {
  AppShell,
  AppShellHeader,
  AppShellNavbar,
  AppShellBody,
  AppShellSidebar,
  AppShellMain,
  Button,
  IconButton,
  Avatar,
  Typography,
} from './src/components'

function DashboardLayout({ children }) {
  return (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <Typography variant="h5">My App</Typography>
          <div className="flex items-center gap-3">
            <IconButton
              size="sm"
              variant="ghost"
              icon={<BellIcon />}
              ariaLabel="Notifications"
            />
            <Avatar size="sm" src="/avatar.jpg" alt="User" />
          </div>
        </AppShellNavbar>
      </AppShellHeader>
      
      <AppShellBody>
        <AppShellSidebar width="md">
          <nav className="p-4 space-y-1">
            <Button variant="primary" fullWidth className="justify-start">
              Dashboard
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              Projects
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              Team
            </Button>
            <Button variant="ghost" fullWidth className="justify-start">
              Settings
            </Button>
          </nav>
        </AppShellSidebar>
        
        <AppShellMain>
          {children}
        </AppShellMain>
      </AppShellBody>
    </AppShell>
  )
}
```

## Theming

### Custom Theme Colors

Update your `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          // Your brand colors
          500: '#your-color',
          600: '#your-darker-color',
          // ...
        },
      },
    },
  },
}
```

### Dark Mode Support

Add dark mode variants:

```tsx
<Card className="dark:bg-gray-800 dark:border-gray-700">
  <CardContent>
    <Typography className="dark:text-white">
      Content
    </Typography>
  </CardContent>
</Card>
```

## Testing

### Example Test with React Testing Library

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './src/components'

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('handles click events', async () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    
    await userEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('shows loading state', () => {
    render(<Button isLoading>Loading</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
```

## TypeScript Tips

### Extend Component Props

```tsx
import type { ButtonProps } from './src/components'

interface CustomButtonProps extends ButtonProps {
  customProp?: string
}

function CustomButton({ customProp, ...props }: CustomButtonProps) {
  return <Button {...props} />
}
```

### Component Composition

```tsx
import { Card, CardContent, type CardProps } from './src/components'

interface StatsCardProps extends CardProps {
  title: string
  value: string | number
  change?: string
}

function StatsCard({ title, value, change, ...cardProps }: StatsCardProps) {
  return (
    <Card {...cardProps}>
      <CardContent className="pt-6">
        <Typography variant="caption" color="muted">{title}</Typography>
        <Typography variant="h3" className="mt-2">{value}</Typography>
        {change && (
          <Typography variant="caption" className="text-green-600 mt-1">
            {change}
          </Typography>
        )}
      </CardContent>
    </Card>
  )
}
```

## Best Practices

1. **Import only what you need** - Tree-shaking friendly
2. **Use TypeScript** - Leverage type safety
3. **Compose components** - Build complex UIs from simple components
4. **Use the cn() utility** - For conditional classes
5. **Follow spacing guidelines** - Use spacing utilities for consistency
6. **Leverage variants** - Use built-in variants before custom styling
7. **Maintain accessibility** - Always provide aria-label for IconButtons
8. **Test your implementations** - Components are testable

## Troubleshooting

### Styles not applying

Ensure Tailwind content paths include your component files:

```js
// tailwind.config.js
content: [
  './src/**/*.{js,ts,jsx,tsx}',
  // Add paths to your files
]
```

### TypeScript errors

Make sure @types are installed:

```bash
npm install -D @types/react @types/node
```

## Support

- Check `COMPONENTS.md` for API documentation
- See `QUICK_START.md` for usage examples
- Review Storybook for interactive examples
- Look at `stories/ExamplePage.stories.tsx` for complete examples

---

Happy coding! 🎉
