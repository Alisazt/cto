# Next.js with Tailwind CSS Custom Theme

A Next.js 14 application with a fully customized Tailwind CSS theme featuring a comprehensive design system.

## Features

- ✨ Custom Tailwind CSS theme with extended configuration
- 🎨 Comprehensive color palette (primary, secondary, accent, semantic)
- 🌈 Pre-configured gradients for backgrounds and text
- 📏 8-point spacing system for consistent layouts
- 🔤 Typography scale with optimal line heights
- 🎭 Smooth animations and transitions
- 💅 Global styles for base elements
- 🛠️ TypeScript theme helper for programmatic access
- 📱 Responsive design utilities
- ⚡ Next.js 14 with App Router

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── globals.css        # Global styles with Tailwind directives
│   │   ├── layout.tsx         # Root layout with font configuration
│   │   └── page.tsx           # Home page
│   └── theme.ts               # Theme helper for programmatic access
├── tailwind.config.ts         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
├── tsconfig.json              # TypeScript configuration
└── THEME_DOCUMENTATION.md     # Comprehensive theme documentation
```

## Theme Configuration

The theme includes:

### Colors
- **Primary**: Blue palette for main actions
- **Secondary**: Purple palette for secondary actions
- **Accent**: Yellow palette for highlights
- **Neutral**: Gray palette for text and backgrounds
- **Semantic**: Success (green), Warning (orange), Error (red)

### Spacing System
Based on 8-point grid (8px base unit):
- Scale: 0, 4, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128...

### Border Radius
Default base: 12px
- Variants: sm (4px), md (12px), lg (16px), xl (24px), 2xl (32px), 3xl (48px)

### Typography
- Font: Inter (Google Fonts)
- Scale: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl, 8xl, 9xl

### Shadows
Multiple depths from xs to 2xl, plus special glow effects

### Animations
Pre-built animations: fade, slide, scale, spin, pulse, bounce

## Usage Examples

### Using Tailwind Classes

```tsx
<div className="bg-primary-500 text-white rounded-md p-4 shadow-lg">
  Primary colored card
</div>
```

### Using Theme Helper

```typescript
import { getColor, getGradient, theme } from '@/theme'

const primaryColor = getColor('primary', 500)
const gradient = getGradient('ocean')
```

### Using Component Classes

```tsx
<button className="btn-primary">Click me</button>
<div className="card">Card content</div>
<input className="input" placeholder="Enter text" />
```

## Documentation

For detailed documentation on all theme features, utilities, and best practices, see [THEME_DOCUMENTATION.md](./THEME_DOCUMENTATION.md).

## Building for Production

```bash
npm run build
npm run start
```

## Customization

To customize the theme:

1. Edit `tailwind.config.ts` to modify theme values
2. Update `src/theme.ts` to reflect changes for programmatic access
3. Adjust `src/app/globals.css` for global style changes

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## License

MIT
