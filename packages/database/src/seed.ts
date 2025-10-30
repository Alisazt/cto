import { prisma } from './client';

async function main() {
  console.log('Starting database seed...');

  // Example seed data - customize as needed
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      name: 'Test User',
    },
  });

  console.log('Created user:', user);

  // Add more seed data as needed

  console.log('Database seed completed!');
}

main()
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
