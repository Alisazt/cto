# Quick Start Guide

Get up and running with the UI Kit in minutes!

## Installation

The project is already set up. Install dependencies:

```bash
npm install
```

## View Components in Storybook

The easiest way to explore all components is through Storybook:

```bash
npm run storybook
```

This will open Storybook at `http://localhost:6006` where you can:
- Browse all components
- See live examples
- Test different variants and states
- View component props documentation
- Copy code examples

## Run the Demo Page

To see components in a real Next.js application:

```bash
npm run dev
```

Open `http://localhost:3000` to see the demo page.

## Using Components in Your Project

### 1. Import the Components

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from './src/components'
```

### 2. Use in Your JSX

```tsx
export default function MyPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Start building your UI!</p>
          <Button variant="primary">Get Started</Button>
        </CardContent>
      </Card>
    </div>
  )
}
```

### 3. Add Tailwind CSS

Make sure your page imports the global styles:

```tsx
import '../src/styles/globals.css'
```

## Component Examples

### Button with Icon

```tsx
<Button 
  variant="primary" 
  leftIcon={
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
    </svg>
  }
>
  Add New
</Button>
```

### Product Card

```tsx
<Card variant="elevated">
  <img 
    src="/product.jpg" 
    alt="Product" 
    className="w-full h-48 object-cover rounded-t-lg"
  />
  <CardHeader>
    <CardTitle>Premium Product</CardTitle>
    <CardDescription>$99.99</CardDescription>
  </CardHeader>
  <CardContent>
    <Typography variant="body2">
      High-quality product with amazing features.
    </Typography>
    <div className="flex gap-2 mt-3">
      <Tag variant="success">In Stock</Tag>
      <Tag variant="primary">Featured</Tag>
    </div>
  </CardContent>
  <CardFooter>
    <Button fullWidth>Add to Cart</Button>
  </CardFooter>
</Card>
```

### User Profile

```tsx
<div className="flex items-center gap-3">
  <Avatar 
    size="lg"
    src="/avatar.jpg"
    alt="John Doe"
  />
  <div>
    <Typography variant="subtitle1">John Doe</Typography>
    <Typography variant="caption" color="muted">
      john@example.com
    </Typography>
    <div className="flex gap-2 mt-1">
      <GradientBadge gradient="gold" size="sm">Premium</GradientBadge>
      <Tag size="sm" variant="success">Active</Tag>
    </div>
  </div>
</div>
```

### Complete Layout

```tsx
import {
  AppShell,
  AppShellHeader,
  AppShellNavbar,
  AppShellMain,
  AppShellFooter,
} from './src/components'

export default function MyApp() {
  return (
    <AppShell>
      <AppShellHeader fixed>
        <AppShellNavbar>
          <Typography variant="h5">My App</Typography>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">Home</Button>
            <Button variant="ghost" size="sm">About</Button>
            <Button size="sm">Sign In</Button>
          </div>
        </AppShellNavbar>
      </AppShellHeader>
      
      <AppShellMain>
        {/* Your page content */}
      </AppShellMain>
      
      <AppShellFooter>
        <Typography variant="caption" color="muted">
          © 2024 My App
        </Typography>
      </AppShellFooter>
    </AppShell>
  )
}
```

## Customizing Styles

### Using the cn() Utility

```tsx
import { cn } from './src/utils/cn'

<Button 
  className={cn(
    'custom-class',
    isSpecial && 'bg-gradient-to-r from-purple-500 to-pink-500'
  )}
>
  Custom Button
</Button>
```

### Overriding Component Styles

All components accept a `className` prop:

```tsx
<Card className="hover:shadow-2xl transition-shadow duration-300">
  Custom styled card
</Card>
```

### Using Spacing Utilities

```tsx
import { spacingClasses, gapClasses } from './src/utils/spacing'

<div className={cn(spacingClasses.lg, gapClasses.md)}>
  {/* p-6 gap-4 */}
</div>
```

## TypeScript Support

All components are fully typed. Your IDE will provide:
- Autocomplete for props
- Type checking
- Inline documentation

```tsx
// TypeScript will suggest all available props
<Button 
  variant="primary"  // Autocomplete: primary | secondary | destructive | ...
  size="md"          // Autocomplete: sm | md | lg | xl
  disabled={false}
  onClick={() => {}}
>
  Click me
</Button>
```

## Building for Production

### Build Storybook

```bash
npm run build-storybook
```

Output will be in `storybook-static/` directory.

### Build Next.js App

```bash
npm run build
npm start
```

## Troubleshooting

### Styles Not Loading

Make sure you've imported the global CSS:

```tsx
import '../src/styles/globals.css'
```

### TypeScript Errors

Run type checking:

```bash
npm run type-check
```

### Storybook Won't Start

1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Try again:
   ```bash
   npm run storybook
   ```

## Next Steps

1. **Explore Storybook** - See all components and their variants
2. **Read Documentation** - Check `COMPONENTS.md` for detailed docs
3. **Customize Theme** - Edit `tailwind.config.js` to match your brand
4. **Build Your App** - Start using components in your pages

## Resources

- **Component Docs**: `COMPONENTS.md`
- **Main README**: `README.md`
- **Storybook**: `npm run storybook`
- **Demo Page**: `npm run dev`

## Support

For issues or questions:
1. Check the component documentation in Storybook
2. Review `COMPONENTS.md` for detailed usage
3. Look at `stories/ExamplePage.stories.tsx` for real-world examples

Happy coding! 🚀
