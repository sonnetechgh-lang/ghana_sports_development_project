import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Seed sports
  const sports = [
    { name: 'Football', category: 'Team Sport' },
    { name: 'Athletics', category: 'Individual Sport' },
    { name: 'Boxing', category: 'Combat Sport' },
    { name: 'Basketball', category: 'Team Sport' },
    { name: 'Tennis', category: 'Racket Sport' },
    { name: 'Swimming', category: 'Aquatic Sport' },
    { name: 'Volleyball', category: 'Team Sport' },
    { name: 'Hockey', category: 'Team Sport' },
    { name: 'Table Tennis', category: 'Racket Sport' },
    { name: 'Handball', category: 'Team Sport' },
    { name: 'Cricket', category: 'Team Sport' },
    { name: 'Badminton', category: 'Racket Sport' },
    { name: 'Weightlifting', category: 'Strength Sport' },
    { name: 'Judo', category: 'Combat Sport' },
    { name: 'Taekwondo', category: 'Combat Sport' },
  ];

  // Use createMany for sports (skip duplicates)
  await prisma.sport.createMany({
    data: sports,
    skipDuplicates: true,
  });

  console.log(`✅ Seeded ${sports.length} sports`);

  // Seed a system admin user (password: admin123)
  const bcrypt = require('bcrypt');
  const passwordHash = await bcrypt.hash('admin123', 12);

  await prisma.user.upsert({
    where: { email: 'admin@gsdp.gov.gh' },
    update: {},
    create: {
      fullName: 'System Administrator',
      email: 'admin@gsdp.gov.gh',
      phoneNumber: '+233200000000',
      passwordHash,
      role: 'system_admin',
      status: 'active',
    },
  });

  console.log('✅ Seeded system admin user (admin@gsdp.gov.gh / admin123)');

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
