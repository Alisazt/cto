# UI Kit - Reusable Design System Components

A comprehensive UI component library built with React, TypeScript, and Tailwind CSS. This kit provides a set of fully-typed, reusable primitives aligned with modern design system principles.

## Features

- 🎨 **Modern Design**: Beautiful, consistent UI components
- 🔒 **Fully Typed**: Complete TypeScript support
- 🎭 **Variants**: Multiple styles for each component (primary, secondary, destructive, etc.)
- ⚡ **Interactions**: Built-in hover, focus, and disabled states
- 📦 **Composable**: Easily combine components to create complex UIs
- 📚 **Documented**: Complete Storybook documentation with examples
- 🎯 **Accessible**: ARIA labels and semantic HTML
- 🌈 **Tailwind CSS**: Utility-first styling with easy customization

## Components

### Button
A versatile button component with multiple variants and sizes.

**Variants:** primary, secondary, destructive, outline, ghost, link  
**Sizes:** sm, md, lg, xl  
**Features:** Loading state, icons, full width

```tsx
import { Button } from './src/components/Button'

<Button variant="primary" size="md">Click me</Button>
<Button variant="destructive" isLoading>Loading...</Button>
<Button leftIcon={<Icon />}>With Icon</Button>
```

### IconButton
Circular button designed for icons.

**Variants:** primary, secondary, destructive, outline, ghost  
**Sizes:** sm, md, lg, xl

```tsx
import { IconButton } from './src/components/IconButton'

<IconButton icon={<HeartIcon />} ariaLabel="Like" variant="primary" />
```

### Card
Flexible container for content with header, content, and footer sections.

**Variants:** default, elevated, outlined, filled  
**Padding:** none, sm, md, lg, xl  
**Features:** Interactive state, composable sections

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './src/components/Card'

<Card variant="elevated">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content goes here</CardContent>
  <CardFooter>Footer actions</CardFooter>
</Card>
```

### Tag/Chip
Small labels for categorization and tagging.

**Variants:** default, primary, secondary, success, warning, destructive, outline  
**Sizes:** sm, md, lg  
**Features:** Removable, with icons

```tsx
import { Tag } from './src/components/Tag'

<Tag variant="primary">New</Tag>
<Tag variant="success" onRemove={() => {}}>Removable</Tag>
<Tag leftIcon={<Icon />}>With Icon</Tag>
```

### Avatar
User profile images with fallback to initials.

**Sizes:** xs, sm, md, lg, xl, 2xl  
**Features:** Image with fallback, initials, avatar groups

```tsx
import { Avatar, AvatarGroup } from './src/components/Avatar'

<Avatar src="/avatar.jpg" alt="John Doe" size="md" />
<Avatar alt="Jane Smith" /> {/* Shows initials */}
<AvatarGroup max={3}>
  <Avatar src="/avatar1.jpg" />
  <Avatar src="/avatar2.jpg" />
  <Avatar src="/avatar3.jpg" />
</AvatarGroup>
```

### GradientBadge
Eye-catching badges with gradient backgrounds.

**Gradients:** primary, sunset, ocean, forest, fire, lavender, midnight, gold  
**Sizes:** sm, md, lg, xl  
**Features:** Animated pulse, icons

```tsx
import { GradientBadge } from './src/components/GradientBadge'

<GradientBadge gradient="gold">Premium</GradientBadge>
<GradientBadge gradient="fire" animated>Hot</GradientBadge>
<GradientBadge icon={<StarIcon />}>Featured</GradientBadge>
```

### Typography
Consistent text styling across the application.

**Variants:** h1, h2, h3, h4, h5, h6, body1, body2, caption, overline, subtitle1, subtitle2  
**Colors:** primary, secondary, default, muted, error  
**Align:** left, center, right, justify

```tsx
import { Typography } from './src/components/Typography'

<Typography variant="h1">Heading</Typography>
<Typography variant="body1" color="muted">Body text</Typography>
<Typography variant="caption" align="center">Caption</Typography>
```

### AppShell
Complete application layout structure.

**Components:** AppShell, AppShellHeader, AppShellNavbar, AppShellSidebar, AppShellMain, AppShellFooter, AppShellBody  
**Features:** Fixed header, sidebar positioning, responsive container

```tsx
import {
  AppShell,
  AppShellHeader,
  AppShellNavbar,
  AppShellSidebar,
  AppShellMain,
  AppShellFooter,
  AppShellBody,
} from './src/components/AppShell'

<AppShell>
  <AppShellHeader fixed>
    <AppShellNavbar>
      {/* Navigation content */}
    </AppShellNavbar>
  </AppShellHeader>
  <AppShellBody>
    <AppShellSidebar width="md">
      {/* Sidebar content */}
    </AppShellSidebar>
    <AppShellMain>
      {/* Main content */}
    </AppShellMain>
  </AppShellBody>
  <AppShellFooter>
    {/* Footer content */}
  </AppShellFooter>
</AppShell>
```

## Utilities

### Spacing
Consistent spacing utilities throughout the application.

```tsx
import { spacing, spacingClasses, marginClasses, gapClasses } from './src/utils/spacing'

// Use in Tailwind classes
<div className={spacingClasses.md}>Content</div>
<div className={gapClasses.lg}>Content</div>

// Or use values directly
const customPadding = spacing.xl // '2rem'
```

### cn (Class Name Utility)
Merge Tailwind classes intelligently with conflict resolution.

```tsx
import { cn } from './src/utils/cn'

<div className={cn('p-4 bg-blue-500', isActive && 'bg-green-500')}>
  Content
</div>
```

## Getting Started

### Installation

```bash
npm install
```

### Development

Run Storybook to view and interact with all components:

```bash
npm run storybook
```

This will start Storybook on `http://localhost:6006`.

### Build Storybook

```bash
npm run build-storybook
```

## Customization

### Tailwind Configuration

The `tailwind.config.js` file includes custom colors and spacing. You can extend these to match your brand:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom primary colors
      },
    },
  },
}
```

### Global Styles

Global styles are defined in `src/styles/globals.css`. Customize CSS variables for consistent theming:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* Add your custom variables */
}
```

## Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **class-variance-authority** - Component variants
- **clsx & tailwind-merge** - Class name utilities
- **Storybook** - Component documentation
- **Next.js** - Framework support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Contributing

Contributions are welcome! Please follow the existing code style and include Storybook stories for any new components.
