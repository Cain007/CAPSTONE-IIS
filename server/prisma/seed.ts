import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');
  console.log('');

  try {
    // Hash the default password: Admin@123
    const hashedPassword = await bcrypt.hash('Admin@123', 12);

    // Create or update owner account
    const owner = await prisma.user.upsert({
      where: { email: 'owner@eridanus.com' },
      update: {}, // Don't update if already exists
      create: {
        email: 'owner@eridanus.com',
        password: hashedPassword,
        fullName: 'System Owner',
        role: 'owner',
        isActive: true,
        mustChangePassword: true,
      },
    });

    console.log('✅ Owner account created successfully!');
    console.log('');
    console.log('📋 Account Details:');
    console.log('   📧 Email:    owner@eridanus.com');
    console.log('   🔑 Password: Admin@123');
    console.log('   👤 Role:     owner');
    console.log('   🆔 ID:       ' + owner.id);
    console.log('');
    console.log('⚠️  IMPORTANT: Change password after first login!');
    console.log('');

  } catch (error) {
    console.error('❌ Error during seed:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error('💥 Fatal error:', e);
    process.exit(1);
  })
  .finally(async () => {
    console.log('🔌 Disconnecting from database...');
    await prisma.$disconnect();
    console.log('✅ Seed completed!');
  });
