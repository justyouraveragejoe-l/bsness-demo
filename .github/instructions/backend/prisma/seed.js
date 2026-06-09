import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const categories = [
    { slug: 'women', name: 'Women' },
    { slug: 'men', name: 'Men' },
    { slug: 'accessories', name: 'Accessories' },
    { slug: 'footwear', name: 'Footwear' },
    { slug: 'pre-orders', name: 'Pre-orders' },
    { slug: 'styling', name: 'Styling / Closet Glow-ups' }
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category
    });
  }

  const adminEmail = 'admin@bsness.com';
  const passwordHash = await bcrypt.hash('Admin123!', 10);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash, role: 'OWNER' }
  });

  await prisma.paymentSetting.upsert({
    where: { provider: 'Orange Money' },
    update: { merchantRef: '+232XXXXXXXX', code: 'OM-CHANGE-ME', isActive: true },
    create: { provider: 'Orange Money', merchantRef: '+232XXXXXXXX', code: 'OM-CHANGE-ME' }
  });

  await prisma.paymentSetting.upsert({
    where: { provider: 'Vult' },
    update: { merchantRef: 'VULT-CHANGE-ME', code: 'VULT-CODE', isActive: true },
    create: { provider: 'Vult', merchantRef: 'VULT-CHANGE-ME', code: 'VULT-CODE' }
  });

  await prisma.siteSetting.upsert({
    where: { key: 'brand_name' },
    update: { value: "B’s_ness" },
    create: { key: 'brand_name', value: "B’s_ness" }
  });

  console.log('Seeded admin: admin@bsness.com / Admin123!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
