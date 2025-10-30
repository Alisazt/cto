# Prisma Database Setup Summary

This document summarizes the Prisma setup that has been completed for this project.

## What Was Created

### 1. Database Package (`packages/database`)

A dedicated package for all database-related code:

- **Package name:** `@repo/database`
- **Location:** `packages/database/`
- **Purpose:** Centralized database client and schema management

### 2. Prisma Schema (`packages/database/prisma/schema.prisma`)

Defined four models with PostgreSQL:

#### User Model
- `id` (String, CUID)
- `email` (String, unique)
- `name` (String, optional)
- `emailVerified` (DateTime, optional)
- `image` (String, optional)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)
- Relations: events, calendarDays, offerTokens

#### Event Model
- `id` (String, CUID)
- `title` (String)
- `description` (String, optional)
- `startTime` (DateTime)
- `endTime` (DateTime)
- `location` (String, optional)
- `userId` (String, foreign key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)
- Indexes: userId, startTime

#### CalendarDay Model
- `id` (String, CUID)
- `date` (DateTime, unique)
- `isBlocked` (Boolean, default: false)
- `notes` (String, optional)
- `userId` (String, foreign key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)
- Indexes: userId, date

#### OfferToken Model
- `id` (String, CUID)
- `token` (String, unique)
- `type` (String)
- `metadata` (JSON, optional)
- `expiresAt` (DateTime)
- `isUsed` (Boolean, default: false)
- `usedAt` (DateTime, optional)
- `userId` (String, optional foreign key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)
- Indexes: token, userId, expiresAt

### 3. Initial Migration

Created the initial migration at `packages/database/prisma/migrations/20240101000000_init/`:

- Creates all tables with proper indexes
- Sets up foreign key constraints
- Configures cascade deletion where appropriate

### 4. PrismaClient Configuration (`packages/database/src/client.ts`)

Implemented a singleton pattern for PrismaClient reuse:

- Prevents multiple PrismaClient instances in development
- Configures appropriate logging based on environment
- Exports PrismaClient instance and all Prisma types

### 5. Helper Actions (`packages/database/src/actions.ts`)

Pre-built helper functions for common operations:

- User CRUD operations
- Event management
- Calendar day management
- Offer token operations

### 6. Seed Script (`packages/database/src/seed.ts`)

Template seed script for populating the database with test data.

### 7. NPM Scripts

Added database management scripts to root `package.json`:

```bash
pnpm db:generate        # Generate Prisma client
pnpm db:push           # Push schema without migrations
pnpm db:migrate        # Create and apply migration
pnpm db:migrate:deploy # Deploy migrations (production)
pnpm db:studio         # Open Prisma Studio
pnpm db:seed           # Seed database
```

### 8. Documentation

- Updated root `README.md` with database setup instructions
- Created `packages/database/README.md` with detailed usage
- Added example usage in `apps/web/src/lib/db-example.ts`

## Configuration Files Created

- `packages/database/package.json` - Package configuration
- `packages/database/tsconfig.json` - TypeScript configuration
- `packages/database/.env.example` - Environment variable template
- `packages/database/.gitignore` - Git ignore rules

## Integration

The database package is integrated into the web app:

- Added `@repo/database` as a dependency in `apps/web/package.json`
- Example usage provided in `apps/web/src/lib/db-example.ts`

## Usage Example

```typescript
import { prisma, getUserByEmail, createUser } from '@repo/database';

// Using the client directly
const users = await prisma.user.findMany();

// Using helper functions
const user = await getUserByEmail('test@example.com');

// Creating related data
const event = await prisma.event.create({
  data: {
    title: 'Meeting',
    startTime: new Date(),
    endTime: new Date(),
    userId: user.id,
  },
});
```

## Next Steps

To use the database in your application:

1. Set up PostgreSQL database
2. Configure `DATABASE_URL` in `packages/database/.env`
3. Run migrations: `pnpm db:migrate`
4. Import and use in your app: `import { prisma } from '@repo/database'`

## Features

✅ Prisma ORM with PostgreSQL
✅ Type-safe database client
✅ Initial migration generated
✅ PrismaClient singleton pattern
✅ Helper functions for common operations
✅ Seed script template
✅ NPM scripts for database management
✅ Comprehensive documentation
✅ Example usage code
