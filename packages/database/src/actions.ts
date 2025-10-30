import { prisma } from './client';

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
  });
}

export async function createUser(data: { email: string; name?: string }) {
  return prisma.user.create({
    data,
  });
}

export async function getEventsByUserId(userId: string) {
  return prisma.event.findMany({
    where: { userId },
    orderBy: { startTime: 'asc' },
  });
}

export async function createEvent(data: {
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  location?: string;
  userId: string;
}) {
  return prisma.event.create({
    data,
  });
}

export async function getCalendarDayByDate(date: Date) {
  return prisma.calendarDay.findUnique({
    where: { date },
  });
}

export async function createOrUpdateCalendarDay(data: {
  date: Date;
  isBlocked?: boolean;
  notes?: string;
  userId: string;
}) {
  return prisma.calendarDay.upsert({
    where: { date: data.date },
    update: {
      isBlocked: data.isBlocked,
      notes: data.notes,
    },
    create: data,
  });
}

export async function getOfferTokenByToken(token: string) {
  return prisma.offerToken.findUnique({
    where: { token },
  });
}

export async function createOfferToken(data: {
  token: string;
  type: string;
  metadata?: any;
  expiresAt: Date;
  userId?: string;
}) {
  return prisma.offerToken.create({
    data: {
      ...data,
      metadata: data.metadata || undefined,
    },
  });
}

export async function markOfferTokenAsUsed(token: string) {
  return prisma.offerToken.update({
    where: { token },
    data: {
      isUsed: true,
      usedAt: new Date(),
    },
  });
}
