# UI Kit Components Documentation

This document provides detailed information about each component in the UI Kit.

## Table of Contents

1. [Button](#button)
2. [IconButton](#iconbutton)
3. [Card](#card)
4. [Tag/Chip](#tagchip)
5. [Avatar](#avatar)
6. [GradientBadge](#gradientbadge)
7. [Typography](#typography)
8. [AppShell](#appshell)
9. [Utilities](#utilities)

---

## Button

A versatile button component supporting multiple variants, sizes, and states.

### Props

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  fullWidth?: boolean
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  disabled?: boolean
  onClick?: () => void
  // ... all standard button HTML attributes
}
```

### Usage Examples

```tsx
// Basic button
<Button>Click me</Button>

// With variant and size
<Button variant="destructive" size="lg">Delete</Button>

// With loading state
<Button isLoading>Saving...</Button>

// With icons
<Button leftIcon={<DownloadIcon />}>Download</Button>
<Button rightIcon={<ArrowIcon />}>Next</Button>

// Full width
<Button fullWidth>Submit</Button>
```

### Variants

- **primary** - Main call-to-action button (blue background)
- **secondary** - Secondary actions (gray background)
- **destructive** - Dangerous actions (red background)
- **outline** - Outlined button with transparent background
- **ghost** - Minimal button with no background
- **link** - Text-only button with underline on hover

---

## IconButton

A circular button designed specifically for icon-only actions.

### Props

```typescript
interface IconButtonProps {
  icon: React.ReactNode
  ariaLabel: string  // Required for accessibility
  variant?: 'primary' | 'secondary' | 'destructive' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  onClick?: () => void
  // ... all standard button HTML attributes
}
```

### Usage Examples

```tsx
// Basic icon button
<IconButton icon={<HeartIcon />} ariaLabel="Like" />

// With variant
<IconButton 
  icon={<TrashIcon />} 
  ariaLabel="Delete" 
  variant="destructive" 
/>

// Different sizes
<IconButton icon={<StarIcon />} ariaLabel="Favorite" size="lg" />
```

---

## Card

A flexible container component with composable sections.

### Components

- `Card` - Main container
- `CardHeader` - Header section with spacing
- `CardTitle` - Title text (h3)
- `CardDescription` - Subtitle/description text
- `CardContent` - Main content area
- `CardFooter` - Footer section (typically for actions)

### Props

```typescript
interface CardProps {
  variant?: 'default' | 'elevated' | 'outlined' | 'filled'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  interactive?: boolean  // Adds hover effects and cursor pointer
  // ... all standard div HTML attributes
}
```

### Usage Examples

```tsx
// Basic card
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description text</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Main content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Elevated card (more shadow)
<Card variant="elevated">...</Card>

// Interactive card (clickable)
<Card interactive onClick={handleClick}>...</Card>

// Card with no padding (for images)
<Card padding="none">
  <img src="..." alt="..." className="w-full" />
  <div className="p-4">Content</div>
</Card>
```

---

## Tag/Chip

Small labels for categorization, filtering, and status indication.

### Props

```typescript
interface TagProps {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'destructive' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  leftIcon?: React.ReactNode
  onRemove?: () => void  // Makes the tag removable with an X button
  // ... all standard span HTML attributes
}
```

### Usage Examples

```tsx
// Basic tag
<Tag>Label</Tag>

// With variant
<Tag variant="success">Active</Tag>
<Tag variant="warning">Pending</Tag>

// With icon
<Tag variant="primary" leftIcon={<StarIcon />}>Featured</Tag>

// Removable tag
<Tag onRemove={() => handleRemove()}>React</Tag>

// Different sizes
<Tag size="sm">Small</Tag>
<Tag size="lg">Large</Tag>
```

### Variants

- **default** - Gray background
- **primary** - Blue background
- **secondary** - Dark gray background
- **success** - Green background (for positive states)
- **warning** - Yellow background (for attention needed)
- **destructive** - Red background (for errors/dangerous states)
- **outline** - Transparent with border

---

## Avatar

User profile images with automatic fallback to initials.

### Components

- `Avatar` - Single avatar
- `AvatarGroup` - Group of overlapping avatars

### Avatar Props

```typescript
interface AvatarProps {
  src?: string
  alt?: string  // Used to generate initials if no image
  fallback?: string  // Custom fallback text
  initials?: string  // Override automatic initials
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  // ... all standard div HTML attributes
}
```

### AvatarGroup Props

```typescript
interface AvatarGroupProps {
  children: React.ReactNode  // Avatar components
  max?: number  // Maximum avatars to show before "+N"
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
}
```

### Usage Examples

```tsx
// With image
<Avatar src="/avatar.jpg" alt="John Doe" />

// With initials (auto-generated from alt)
<Avatar alt="John Doe" />  // Shows "JD"

// Custom initials
<Avatar initials="AB" />

// Custom fallback
<Avatar fallback="?" />

// Avatar group
<AvatarGroup max={3}>
  <Avatar src="/user1.jpg" alt="User 1" />
  <Avatar src="/user2.jpg" alt="User 2" />
  <Avatar src="/user3.jpg" alt="User 3" />
  <Avatar src="/user4.jpg" alt="User 4" />
  // Shows 3 avatars + "+1"
</AvatarGroup>
```

---

## GradientBadge

Eye-catching badges with colorful gradient backgrounds.

### Props

```typescript
interface GradientBadgeProps {
  gradient?: 'primary' | 'sunset' | 'ocean' | 'forest' | 'fire' | 'lavender' | 'midnight' | 'gold'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  animated?: boolean  // Adds pulse animation
  icon?: React.ReactNode
  // ... all standard span HTML attributes
}
```

### Usage Examples

```tsx
// Basic badge
<GradientBadge>Premium</GradientBadge>

// With gradient
<GradientBadge gradient="gold">Gold Member</GradientBadge>
<GradientBadge gradient="fire">Hot</GradientBadge>

// With icon
<GradientBadge gradient="gold" icon={<StarIcon />}>
  Featured
</GradientBadge>

// Animated
<GradientBadge animated>New</GradientBadge>
```

### Gradients

- **primary** - Blue to purple
- **sunset** - Orange to pink
- **ocean** - Cyan to blue
- **forest** - Green to emerald
- **fire** - Red to orange
- **lavender** - Purple to pink
- **midnight** - Deep indigo to purple
- **gold** - Yellow to orange

---

## Typography

Consistent text styling throughout the application.

### Props

```typescript
interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'overline' | 'subtitle1' | 'subtitle2'
  color?: 'primary' | 'secondary' | 'default' | 'muted' | 'error'
  align?: 'left' | 'center' | 'right' | 'justify'
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label'
  // ... all standard element HTML attributes
}
```

### Usage Examples

```tsx
// Headings
<Typography variant="h1">Main Heading</Typography>
<Typography variant="h2">Subheading</Typography>

// Body text
<Typography variant="body1">Regular paragraph text.</Typography>
<Typography variant="body2">Smaller body text.</Typography>

// Special text
<Typography variant="caption" color="muted">Helper text</Typography>
<Typography variant="overline">OVERLINE TEXT</Typography>

// Custom element with different styling
<Typography variant="h3" as="h2">
  Styled as h3 but renders as h2 for SEO
</Typography>

// Colors
<Typography color="primary">Primary colored text</Typography>
<Typography color="error">Error message</Typography>
<Typography color="muted">Subtle text</Typography>

// Alignment
<Typography align="center">Centered text</Typography>
```

### Variants

- **h1-h6** - Heading levels (progressively smaller)
- **body1** - Regular paragraph text (16px)
- **body2** - Smaller paragraph text (14px)
- **caption** - Small helper text (12px)
- **overline** - Uppercase label text (12px, tracked)
- **subtitle1** - Medium weight subtitle (16px)
- **subtitle2** - Medium weight smaller subtitle (14px)

---

## AppShell

Complete application layout structure.

### Components

- `AppShell` - Root layout container
- `AppShellHeader` - Top header area
- `AppShellNavbar` - Navigation bar inside header
- `AppShellBody` - Main body container (for sidebar layouts)
- `AppShellSidebar` - Left or right sidebar
- `AppShellMain` - Main content area
- `AppShellFooter` - Bottom footer area

### Props

```typescript
interface AppShellHeaderProps {
  fixed?: boolean  // Makes header sticky
}

interface AppShellSidebarProps {
  width?: 'sm' | 'md' | 'lg'
  position?: 'left' | 'right'
}

interface AppShellMainProps {
  withContainer?: boolean  // Adds container with padding
}
```

### Usage Examples

```tsx
// Basic layout
<AppShell>
  <AppShellHeader>
    <AppShellNavbar>
      <Logo />
      <Navigation />
    </AppShellNavbar>
  </AppShellHeader>
  <AppShellMain>
    <h1>Content</h1>
  </AppShellMain>
  <AppShellFooter>
    <Copyright />
  </AppShellFooter>
</AppShell>

// With sidebar
<AppShell>
  <AppShellHeader fixed>
    <AppShellNavbar>...</AppShellNavbar>
  </AppShellHeader>
  <AppShellBody>
    <AppShellSidebar width="md">
      <nav>Sidebar content</nav>
    </AppShellSidebar>
    <AppShellMain>
      Main content
    </AppShellMain>
  </AppShellBody>
  <AppShellFooter>...</AppShellFooter>
</AppShell>

// With right sidebar
<AppShell>
  <AppShellHeader>...</AppShellHeader>
  <AppShellBody>
    <AppShellMain>Main content</AppShellMain>
    <AppShellSidebar position="right" width="sm">
      Sidebar content
    </AppShellSidebar>
  </AppShellBody>
</AppShell>

// Full-width content (no container)
<AppShellMain withContainer={false}>
  {/* Full width content */}
</AppShellMain>
```

---

## Utilities

### cn() - Class Name Utility

Intelligently merge Tailwind CSS classes with conflict resolution.

```tsx
import { cn } from './src/utils/cn'

// Basic usage
<div className={cn('p-4 bg-blue-500', isActive && 'bg-green-500')}>
  // bg-green-500 will override bg-blue-500 when active
</div>

// Merge multiple classes
const buttonClass = cn(
  'px-4 py-2 rounded',
  variant === 'primary' && 'bg-blue-500',
  variant === 'secondary' && 'bg-gray-500',
  disabled && 'opacity-50 cursor-not-allowed'
)
```

### Spacing Utilities

Consistent spacing values throughout the application.

```tsx
import { spacing, spacingClasses, marginClasses, gapClasses } from './src/utils/spacing'

// Use spacing values
const style = { padding: spacing.md }  // '1rem'

// Use spacing classes
<div className={spacingClasses.lg}>Content</div>  // p-6
<div className={gapClasses.md}>Content</div>      // gap-4

// Available sizes: xs, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl
```

---

## Interaction States

All components support standard interaction states:

### Hover
All interactive components have hover states defined with subtle visual feedback.

### Focus
Focus states use ring utilities for accessibility, visible when navigating with keyboard.

### Disabled
Disabled components have reduced opacity and pointer-events: none.

### Active
Active/pressed states provide immediate visual feedback on click.

---

## Accessibility

All components follow accessibility best practices:

- Semantic HTML elements
- ARIA labels where needed (e.g., IconButton requires ariaLabel)
- Keyboard navigation support
- Focus indicators
- Color contrast ratios meet WCAG standards
- Screen reader friendly markup

---

## Customization

### Tailwind Configuration

Customize colors, spacing, and other design tokens in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Your brand colors
      },
    },
  },
}
```

### CSS Variables

Global CSS variables in `src/styles/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* Add your variables */
}
```

### Component Overrides

All components accept `className` prop for overrides:

```tsx
<Button className="my-custom-class">
  Custom styled button
</Button>
```

---

## Best Practices

1. **Use semantic HTML** - Components render appropriate HTML elements
2. **Provide alt text** - Always include alt text for images and aria-label for icon buttons
3. **Use variants** - Leverage built-in variants instead of custom styling when possible
4. **Composition** - Combine components (e.g., Card with Avatar and Typography)
5. **Consistent spacing** - Use the spacing utilities for consistency
6. **Type safety** - Leverage TypeScript for better DX and fewer bugs

---

## Examples

See the `stories/ExamplePage.stories.tsx` file for a complete dashboard example using all components together.

Run Storybook to explore all components interactively:

```bash
npm run storybook
```
