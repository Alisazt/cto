# @repo/database

Shared Prisma database client and schema for the monorepo.

## Setup

1. Set up your DATABASE_URL environment variable:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

2. Install dependencies:

```bash
pnpm install
```

3. Generate Prisma client:

```bash
pnpm db:generate
```

4. Run migrations:

```bash
pnpm db:migrate
```

## Scripts

- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema changes to database (without migrations)
- `pnpm db:migrate` - Create and apply a new migration
- `pnpm db:migrate:deploy` - Apply pending migrations (for production)
- `pnpm db:studio` - Open Prisma Studio
- `pnpm db:seed` - Seed the database with test data

## Usage

```typescript
import { prisma } from '@repo/database';

// Example: Find all users
const users = await prisma.user.findMany();

// Example: Create a new event
const event = await prisma.event.create({
  data: {
    title: 'Meeting',
    startTime: new Date(),
    endTime: new Date(),
    userId: 'user-id',
  },
});
```

## Models

- **User**: User accounts with email, name, and timestamps
- **Event**: Calendar events with title, description, times, and location
- **CalendarDay**: Special calendar days that can be blocked with notes
- **OfferToken**: Tokens for offers with expiration and usage tracking
