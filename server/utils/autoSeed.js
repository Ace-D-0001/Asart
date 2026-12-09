const Admin = require('../models/Admin');
const Studio = require('../models/Studio');
const Project = require('../models/Project');
const Research = require('../models/Research');
const Publication = require('../models/Publication');
const Award = require('../models/Award');
const SiteSettings = require('../models/SiteSettings');

const projectsData = require('../seed/data/projects');
const studioData = require('../seed/data/studio');
const researchData = require('../seed/data/research');
const publicationsData = require('../seed/data/publications');
const awardsData = require('../seed/data/awards');
const settingsData = require('../seed/data/settings');

const checkAndAutoSeed = async () => {
  try {
    const projectCount = await Project.countDocuments();
    if (projectCount > 0) {
      return; // Database already contains records
    }

    console.log('[AutoSeed] Empty database detected. Populating initial architectural demo data...');

    // 1. Admin
    const adminExists = await Admin.findOne({ email: 'admin@asadullah.com' });
    if (!adminExists) {
      await Admin.create({
        name: 'Asadullah Admin',
        email: 'admin@asadullah.com',
        password: 'Admin@2024',
        role: 'admin',
      });
      console.log('[AutoSeed] Default Admin created: admin@asadullah.com / Admin@2024');
    }

    // 2. Studio
    const studioExists = await Studio.findOne();
    if (!studioExists) {
      await Studio.create(studioData);
    }

    // 3. Settings
    const settingsExists = await SiteSettings.findOne();
    if (!settingsExists) {
      await SiteSettings.create(settingsData);
    }

    // 4. Projects
    await Project.insertMany(projectsData);
    console.log(`[AutoSeed] Inserted ${projectsData.length} architectural projects.`);

    // 5. Research
    await Research.insertMany(researchData);

    // 6. Publications
    await Publication.insertMany(publicationsData);

    // 7. Awards
    await Award.insertMany(awardsData);

    console.log('[AutoSeed] Demo architecture data successfully initialized!');
  } catch (err) {
    console.warn('[AutoSeed] Non-critical warning during auto-seed:', err.message);
  }
};

module.exports = checkAndAutoSeed;
