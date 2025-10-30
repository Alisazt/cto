// Example usage of the database package in server components and actions
// This file demonstrates how to use Prisma in Next.js App Router

import { prisma, getUserByEmail, createUser, createEvent } from '@repo/database';

// Example 1: Direct Prisma client usage
export async function getAllUsers() {
  const users = await prisma.user.findMany();
  return users;
}

// Example 2: Using helper functions
export async function findOrCreateUser(email: string, name?: string) {
  let user = await getUserByEmail(email);
  
  if (!user) {
    user = await createUser({ email, name });
  }
  
  return user;
}

// Example 3: Creating related data
export async function createUserEvent(userId: string, title: string, startTime: Date, endTime: Date) {
  return createEvent({
    title,
    startTime,
    endTime,
    userId,
  });
}

// Example 4: Complex query with relations
export async function getUserWithEvents(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: {
      events: {
        orderBy: { startTime: 'asc' },
      },
      calendarDays: true,
      offerTokens: {
        where: {
          isUsed: false,
          expiresAt: { gte: new Date() },
        },
      },
    },
  });
}
