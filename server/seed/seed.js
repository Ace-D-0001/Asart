const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').join(__dirname, '..', '..', '.env') });
require('dotenv').config(); // Also check server/.env

const connectDB = require('../config/db');
const Admin = require('../models/Admin');
const Studio = require('../models/Studio');
const Project = require('../models/Project');
const Research = require('../models/Research');
const Publication = require('../models/Publication');
const Award = require('../models/Award');
const SiteSettings = require('../models/SiteSettings');

const projectsData = require('./data/projects');
const studioData = require('./data/studio');
const researchData = require('./data/research');
const publicationsData = require('./data/publications');
const awardsData = require('./data/awards');
const settingsData = require('./data/settings');

const seedDatabase = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB...');
    await connectDB();

    console.log('[Seed] Clearing existing collections...');
    await Promise.all([
      Admin.deleteMany({}),
      Studio.deleteMany({}),
      Project.deleteMany({}),
      Research.deleteMany({}),
      Publication.deleteMany({}),
      Award.deleteMany({}),
      SiteSettings.deleteMany({}),
    ]);

    console.log('[Seed] Creating default Admin account...');
    const admin = await Admin.create({
      name: 'Asadullah Admin',
      email: 'admin@asadullah.com',
      password: 'Admin@2024',
      role: 'admin',
    });
    console.log(`[Seed] Admin created: ${admin.email} (Password: Admin@2024)`);

    console.log('[Seed] Inserting Studio profile...');
    await Studio.create(studioData);

    console.log('[Seed] Inserting Site Settings...');
    await SiteSettings.create(settingsData);

    console.log(`[Seed] Inserting ${projectsData.length} projects...`);
    await Project.insertMany(projectsData);

    console.log(`[Seed] Inserting ${researchData.length} research articles...`);
    await Research.insertMany(researchData);

    console.log(`[Seed] Inserting ${publicationsData.length} publications...`);
    await Publication.insertMany(publicationsData);

    console.log(`[Seed] Inserting ${awardsData.length} awards...`);
    await Award.insertMany(awardsData);

    console.log('----------------------------------------------------');
    console.log('✅ DATABASE SEEDING COMPLETE');
    console.log('----------------------------------------------------');
    console.log('Admin Email:    admin@asadullah.com');
    console.log('Admin Password: Admin@2024');
    console.log(`Projects:       ${projectsData.length}`);
    console.log(`Research:       ${researchData.length}`);
    console.log(`Publications:   ${publicationsData.length}`);
    console.log(`Awards:         ${awardsData.length}`);
    console.log('----------------------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error(`[Seed] Error seeding database: ${error.message}`);
    console.error(error.stack);
    process.exit(1);
  }
};

seedDatabase();
