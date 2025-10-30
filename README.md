# Monorepo

A pnpm-based monorepo containing Next.js 14 and Expo React Native applications.

## Structure

```
.
├── apps/
│   ├── web/          # Next.js 14 App Router application
│   └── mobile/       # Expo React Native application
├── packages/
│   └── database/     # Prisma database client and schema
└── pnpm-workspace.yaml
```

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

### Installation

Install dependencies for all apps:

```bash
pnpm install
```

### Development

Run all apps in development mode:

```bash
pnpm dev
```

Run specific apps:

```bash
# Web app (Next.js)
pnpm dev:web

# Mobile app (Expo)
pnpm dev:mobile
```

### Building

Build all apps:

```bash
pnpm build
```

Build specific apps:

```bash
# Web app
pnpm build:web

# Mobile app
pnpm build:mobile
```

### Linting

Lint all apps:

```bash
pnpm lint
```

Lint specific apps:

```bash
pnpm lint:web
pnpm lint:mobile
```

### Type Checking

Type check all apps:

```bash
pnpm type-check
```

## Apps

### Web (`apps/web`)

Next.js 14 application using the App Router.

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Port:** 3000 (default)

### Mobile (`apps/mobile`)

Expo React Native application.

- **Framework:** Expo with expo-router
- **Language:** TypeScript
- **Platforms:** iOS, Android, Web

To run on specific platforms:

```bash
cd apps/mobile
pnpm ios      # iOS simulator
pnpm android  # Android emulator
pnpm web      # Web browser
```

## Database

This project uses Prisma with PostgreSQL. The database package is located at `packages/database`.

### Setup

1. Set up your PostgreSQL database and update the `DATABASE_URL` in `packages/database/.env`:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

2. Generate the Prisma client:

```bash
pnpm db:generate
```

3. Run migrations:

```bash
pnpm db:migrate
```

### Database Scripts

- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema changes to database (without migrations)
- `pnpm db:migrate` - Create and apply a new migration
- `pnpm db:migrate:deploy` - Apply pending migrations (for production)
- `pnpm db:studio` - Open Prisma Studio
- `pnpm db:seed` - Seed the database with test data

### Using the Database

Import the database client in your app:

```typescript
import { prisma } from '@repo/database';

// Example: Find all users
const users = await prisma.user.findMany();
```

See `packages/database/README.md` for more details.

## Environment Variables

Copy `.env.example` files to `.env.local` in each app and fill in the required values:

```bash
# Root
cp .env.example .env.local

# Web app
cp apps/web/.env.example apps/web/.env.local

# Mobile app
cp apps/mobile/.env.example apps/mobile/.env.local

# Database
cp packages/database/.env.example packages/database/.env
```

## Adding Shared Packages

To add a shared package:

1. Create a new directory in `packages/`
2. Add a `package.json` with a name like `@monorepo/package-name`
3. Reference it in app dependencies

Example:

```json
{
  "dependencies": {
    "@monorepo/shared-ui": "workspace:*"
  }
}
```

## Technology Stack

- **Package Manager:** pnpm
- **Language:** TypeScript
- **Web Framework:** Next.js 14 (App Router)
- **Mobile Framework:** Expo (React Native)
- **Database:** PostgreSQL with Prisma ORM
- **Linting:** ESLint
- **Type Checking:** TypeScript

## License

Private
