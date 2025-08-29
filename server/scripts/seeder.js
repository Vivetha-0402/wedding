const fs = require('fs');
const connectDB = require('../config/db');
const Vendor = require('../models/Vendor');

const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://viveaarthi04_db_user:wedding@cluster0.sn9errr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

async function seedData() {
  await connectDB(MONGO_URI);
  await Vendor.deleteMany({});
  const data = JSON.parse(fs.readFileSync('server/data/vendors.json', 'utf-8'));
  await Vendor.insertMany(data);
  console.log(`✅ Seeded ${data.length} vendors successfully!`);
  process.exit(0);
}

seedData();