import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Enterprise Database Seed...');

  // 1. CLEAR EXISTING DATA
  console.log('🧹 Clearing old data...');
  await prisma.ioTTelemetryLog.deleteMany();
  await prisma.ioTDevice.deleteMany();
  await prisma.student.deleteMany();
  await prisma.user.deleteMany();
  await prisma.floor.deleteMany();
  await prisma.building.deleteMany();
  await prisma.campus.deleteMany();
  await prisma.institution.deleteMany();

  // 1.5 SEED SUPERADMIN USER
  console.log('👑 Seeding Superadmin...');
  const bcrypt = require('bcryptjs');
  const hashedPassword = await bcrypt.hash('CampusAdmin2026!', 10);
  
  await prisma.user.create({
    data: {
      email: 'superadmin@campusos.in',
      passwordHash: hashedPassword,
      firstName: 'System',
      lastName: 'Administrator',
      isActive: true,
      lastLoginAt: new Date(),
    }
  });

  // 2. SEED INSTITUTION & CAMPUS
  console.log('🏫 Seeding Institution...');
  const inst = await prisma.institution.create({
    data: {
      name: 'Global Institute of Technology',
      slug: 'global-tech',
      planTier: 'ENTERPRISE',
      billingStatus: 'ACTIVE',
      campuses: {
        create: [
          { name: 'Main Campus', location: 'Bangalore' },
          { name: 'North Campus', location: 'Delhi' }
        ]
      }
    },
    include: { campuses: true }
  });

  const mainCampus = inst.campuses[0];

  // 3. SEED BUILDINGS & IOT HARDWARE (DIGITAL TWIN)
  console.log('🏢 Seeding Buildings and IoT Hardware...');
  const building = await prisma.building.create({
    data: {
      campusId: mainCampus.id,
      name: 'Advanced Computing Block',
      floors: {
        create: [
          { name: 'Ground Floor' },
          { name: 'First Floor' }
        ]
      },
      devices: {
        create: [
          { deviceType: 'HVAC', macAddress: '00:1A:2B:3C:4D:5E', ipAddress: '192.168.1.10', status: 'ONLINE' },
          { deviceType: 'SMART_LOCK', macAddress: '00:1A:2B:3C:4D:5F', ipAddress: '192.168.1.11', status: 'ONLINE' },
          { deviceType: 'CCTV', macAddress: '00:1A:2B:3C:4D:60', ipAddress: '192.168.1.12', status: 'ONLINE' },
        ]
      }
    },
    include: { devices: true }
  });

  // Insert Mock Telemetry
  console.log('📡 Seeding Telemetry Data...');
  const hvac = building.devices.find(d => d.deviceType === 'HVAC');
  if (hvac) {
    await prisma.ioTTelemetryLog.create({
      data: { deviceId: hvac.id, payload: { temp: 23.5, humidity: 45 } }
    });
  }

  // 4. SEED STUDENTS & INDIA STACK
  console.log('🎓 Seeding Students & Credentials...');
  const students = [
    { firstName: 'Aarav', lastName: 'Patel', email: 'aarav.p@student.edu', rollNumber: 'CS23-001' },
    { firstName: 'Diya', lastName: 'Sharma', email: 'diya.s@student.edu', rollNumber: 'CS23-002' },
    { firstName: 'Rohan', lastName: 'Gupta', email: 'rohan.g@student.edu', rollNumber: 'CS23-003' },
  ];

  for (const stu of students) {
    const created = await prisma.student.create({
      data: {
        userId: `usr_${Math.random().toString(36).substring(7)}`,
        institutionId: inst.id,
        ...stu,
        abcCredits: {
          create: {
            abcId: `ABC-${Math.floor(100000000000 + Math.random() * 900000000000)}`,
            totalCredits: 120
          }
        },
        digiLocker: {
          create: {
            digilockerId: `DL-${stu.rollNumber}`,
            syncStatus: 'CONNECTED'
          }
        }
      }
    });

    // Seed Aadhaar
    await prisma.governmentDocument.create({
      data: {
        studentId: created.id,
        documentType: 'AADHAAR',
        documentNumber: `XXXX-XXXX-${Math.floor(1000 + Math.random() * 9000)}`,
        issuer: 'UIDAI',
        issueDate: new Date('2020-01-01'),
        isVerified: true,
        fileUrl: 'https://digilocker.gov.in/mock-aadhaar.pdf'
      }
    });
  }

  // 5. SEED LOW CODE APP (CAFETERIA)
  console.log('🛠️ Seeding Low-Code Custom App...');
  await prisma.customApp.create({
    data: {
      name: 'Cafeteria Feedback',
      slug: 'cafeteria-feedback',
      icon: 'coffee',
      models: {
        create: [
          {
            name: 'Cafeteria Feedback Data',
            tableName: 'custom_cafeteria_feedback',
            fields: {
              create: [
                { fieldName: 'student_id', fieldType: 'STRING', isRequired: true },
                { fieldName: 'rating', fieldType: 'NUMBER', isRequired: true },
                { fieldName: 'comments', fieldType: 'STRING', isRequired: false },
              ]
            }
          }
        ]
      }
    }
  });

  console.log('✅ Enterprise Database Seeding Complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
