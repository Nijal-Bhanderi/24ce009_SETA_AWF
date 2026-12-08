require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB for seeding');

  await Hub.deleteMany({});
  const hubs = await Hub.insertMany([
    {
      name: 'Ahmedabad Central Hub',
      city: 'Ahmedabad',
      pincode: '380001',
      isOperational: true,
    },
    {
      name: 'Surat Express Hub',
      city: 'Surat',
      pincode: '395003',
      isOperational: true,
    },
    {
      name: 'Vadodara North Hub',
      city: 'Vadodara',
      pincode: '390001',
      isOperational: false,
    },
  ]);

  console.log(`Seeded ${hubs.length} hubs (including 1 non-operational hub)`);

  // Seed a sample agent account directly in MongoDB (for testing agent routes)
  const existingAgent = await Customer.findOne({ email: 'agent@swiftparcel.com' });
  if (!existingAgent) {
    const hashedPassword = await bcrypt.hash('agent123', 10);
    await Customer.create({
      name: 'Delivery Agent',
      email: 'agent@swiftparcel.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'agent',
    });
    console.log('Seeded sample agent: agent@swiftparcel.com / agent123');
  }

  await mongoose.disconnect();
  console.log('Seeding complete');
};

seedData().catch((err) => {
  console.error('Seed error:', err.message);
  process.exit(1);
});
