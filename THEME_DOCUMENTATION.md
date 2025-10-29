# Tailwind Theme Documentation

This document describes the custom Tailwind CSS theme configuration and how to use it in your Next.js application.

## Overview

The theme has been configured with a comprehensive design system including:

- **Color Palette**: Primary, secondary, accent, neutral, and semantic colors
- **Gradients**: Pre-configured gradient backgrounds
- **Typography**: Harmonious font size scale with line heights
- **Spacing**: 8-point grid system
- **Border Radius**: 12px base with variants
- **Shadows**: Multiple shadow depths
- **Animations**: Custom keyframe animations

## Color Palette

### Primary Colors (Blue)
Used for main actions and brand elements.

```tsx
// Usage in Tailwind classes
<div className="bg-primary-500 text-primary-50">
  Primary color
</div>

// Available shades: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950
```

### Secondary Colors (Purple)
Used for secondary actions and accents.

```tsx
<button className="bg-secondary-600 hover:bg-secondary-700">
  Secondary Button
</button>
```

### Accent Colors (Yellow)
Used for highlights and special emphasis.

```tsx
<span className="text-accent-500">Highlighted text</span>
```

### Semantic Colors
- **Success**: Green palette for success states
- **Warning**: Orange palette for warning states
- **Error**: Red palette for error states

```tsx
<div className="border-success-500 bg-success-50 text-success-700">
  Success message
</div>
```

## Gradients

Pre-configured gradients available as background utilities:

```tsx
// Primary gradient
<div className="bg-gradient-primary">Content</div>

// Available gradients:
// - bg-gradient-primary (blue gradient)
// - bg-gradient-secondary (purple gradient)
// - bg-gradient-accent (yellow gradient)
// - bg-gradient-sunset (multi-color)
// - bg-gradient-ocean (blue to purple)
// - bg-gradient-forest (green to blue)
```

### Text Gradients

Apply gradients to text with utility classes:

```tsx
<h1 className="text-gradient-primary">Gradient Text</h1>
```

## Typography

### Font Families

- **Sans**: Inter (variable font from Google Fonts)
- **Display**: Inter (for headings)
- **Mono**: System monospace (for code)

```tsx
<p className="font-sans">Body text</p>
<h1 className="font-display">Display heading</h1>
<code className="font-mono">Code snippet</code>
```

### Font Sizes

Based on a modular scale with appropriate line heights:

| Class | Size | Line Height | Usage |
|-------|------|-------------|-------|
| text-xs | 0.75rem | 1rem | Fine print |
| text-sm | 0.875rem | 1.25rem | Small text |
| text-base | 1rem | 1.5rem | Body text |
| text-lg | 1.125rem | 1.75rem | Emphasized text |
| text-xl | 1.25rem | 1.75rem | Small headings |
| text-2xl | 1.5rem | 2rem | H4 headings |
| text-3xl | 1.875rem | 2.25rem | H3 headings |
| text-4xl | 2.25rem | 2.5rem | H2 headings |
| text-5xl | 3rem | 1 | H1 headings |

Larger sizes (6xl through 9xl) are available for hero sections and displays.

## Spacing System

Based on an 8-point grid system for consistent spacing:

- Base unit: 0.5rem (8px)
- Scale: 0, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96

```tsx
// Margin
<div className="m-2">8px margin</div>
<div className="m-4">16px margin</div>
<div className="m-8">32px margin</div>

// Padding
<div className="p-6">24px padding</div>
<div className="px-4 py-2">16px horizontal, 8px vertical</div>

// Gap
<div className="flex gap-4">16px gap</div>
```

## Border Radius

Default base radius is 12px:

```tsx
// Rounded corners
<div className="rounded">12px border radius (default)</div>
<div className="rounded-sm">4px border radius</div>
<div className="rounded-md">12px border radius</div>
<div className="rounded-lg">16px border radius</div>
<div className="rounded-xl">24px border radius</div>
<div className="rounded-2xl">32px border radius</div>
<div className="rounded-3xl">48px border radius</div>
<div className="rounded-full">Full circle</div>
```

## Shadows

Multiple shadow depths for elevation:

```tsx
<div className="shadow-xs">Extra small shadow</div>
<div className="shadow-sm">Small shadow</div>
<div className="shadow">Default shadow</div>
<div className="shadow-md">Medium shadow</div>
<div className="shadow-lg">Large shadow</div>
<div className="shadow-xl">Extra large shadow</div>
<div className="shadow-2xl">2XL shadow</div>

// Special glow effects
<div className="shadow-glow-primary">Primary glow</div>
<div className="shadow-glow-secondary">Secondary glow</div>
<div className="shadow-glow-accent">Accent glow</div>
```

## Animations

Pre-configured animations with optimal timing:

```tsx
// Fade animations
<div className="animate-fade-in">Fade in</div>
<div className="animate-fade-out">Fade out</div>

// Slide animations
<div className="animate-slide-in-up">Slide from bottom</div>
<div className="animate-slide-in-down">Slide from top</div>
<div className="animate-slide-in-left">Slide from left</div>
<div className="animate-slide-in-right">Slide from right</div>

// Scale animations
<div className="animate-scale-in">Scale in</div>
<div className="animate-scale-out">Scale out</div>

// Standard animations
<div className="animate-spin">Spinning</div>
<div className="animate-pulse">Pulsing</div>
<div className="animate-bounce">Bouncing</div>
```

## Theme Helper (theme.ts)

For programmatic access to theme values in JavaScript/TypeScript:

```typescript
import { theme, getColor, getGradient, getSpacing } from '@/theme'

// Access colors
const primaryColor = getColor('primary', 500) // '#0ea5e9'
const errorColor = getColor('error', 600) // '#dc2626'

// Access gradients
const gradient = getGradient('primary') // 'linear-gradient(...)'

// Access spacing
const spacing = getSpacing(4) // '1rem'

// Direct access
const colors = theme.colors.primary
const shadows = theme.shadows.lg
```

### Type Safety

The theme helper includes TypeScript types:

```typescript
import type { ColorScale, ColorShade, Gradient, FontSize } from '@/theme'

type MyColor = ColorScale // 'primary' | 'secondary' | 'accent' | ...
type MyShade = ColorShade // 50 | 100 | 200 | ... | 950
```

## Global Styles

Base typography and element styles are configured in `globals.css`:

### Headings
- All headings are semibold by default
- Appropriate sizes and line heights are pre-configured
- Use semantic HTML (h1-h6) for automatic styling

### Links
- Primary color by default
- Hover states with smooth transitions

### Code Blocks
- Inline code: rounded background with padding
- Code blocks: dark background with syntax highlighting support

## Component Classes

Pre-built component classes for common UI elements:

### Buttons

```tsx
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
<button className="btn-outline">Outline Button</button>
```

### Cards

```tsx
<div className="card">
  <h3>Card Title</h3>
  <p>Card content</p>
</div>
```

### Inputs

```tsx
<input type="text" className="input" placeholder="Enter text" />
```

### Container

```tsx
<div className="container-custom">
  Responsive container with proper padding
</div>
```

## Best Practices

1. **Use Semantic Colors**: Choose colors based on meaning (success, error, warning) rather than specific colors
2. **Consistent Spacing**: Stick to the 8pt grid system for alignment
3. **Responsive Design**: Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:)
4. **Accessibility**: Maintain proper contrast ratios (use 600-700 shades for text on light backgrounds)
5. **Performance**: Use the theme helper for dynamic styles to maintain consistency

## Examples

### Hero Section

```tsx
<section className="bg-gradient-ocean py-20 text-white">
  <div className="container-custom">
    <h1 className="mb-4 text-6xl">Welcome</h1>
    <p className="text-xl opacity-90">Beautiful design system</p>
    <button className="btn-primary mt-8">Get Started</button>
  </div>
</section>
```

### Card Grid

```tsx
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  <div className="card hover:shadow-lg transition-shadow">
    <h3 className="mb-2">Feature 1</h3>
    <p className="text-sm">Description</p>
  </div>
  {/* More cards... */}
</div>
```

### Form

```tsx
<form className="card max-w-md space-y-4">
  <input type="email" className="input" placeholder="Email" />
  <input type="password" className="input" placeholder="Password" />
  <button type="submit" className="btn-primary w-full">
    Sign In
  </button>
</form>
```

## Customization

To modify the theme, edit `tailwind.config.ts`:

1. Add new colors to the `colors` object
2. Define new gradients in `backgroundImage`
3. Extend spacing values in the `spacing` object
4. Add custom animations in `keyframes` and `animation`

After modifying the config, update `src/theme.ts` to maintain consistency between Tailwind and programmatic access.
