require('dotenv').config();

const mongoose = require('mongoose');

const Admin = require('./models/Admin');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding...');

    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    const existingAdmin = await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() });

    if (existingAdmin) {
      console.log(`Admin already exists with email: ${ADMIN_EMAIL}`);
    } else {
      const admin = await Admin.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
      });

      console.log(`Admin created successfully:`);

      console.log(`  Name:  ${admin.name}`);

      console.log(`  Email: ${admin.email}`);
    }

    await mongoose.disconnect();
    console.log('MongoDB Disconnected. Seeding complete.');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding Error: ${error.message}`);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedAdmin();
