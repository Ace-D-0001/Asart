const SiteSettings = require('../models/SiteSettings');
const Project = require('../models/Project');
const Research = require('../models/Research');
const Publication = require('../models/Publication');
const Award = require('../models/Award');

// @desc    Get site settings (singleton)
// @route   GET /api/settings
// @access  Public
exports.getSettings = async (req, res, next) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create({
        siteName: 'ASADULLAH',
        tagline: 'Architecture / Research / Design',
        logoText: 'ASADULLAH',
        footerText: '© 2026 ASADULLAH. All rights reserved.',
        email: 'info@asadullah.com',
        phone: '+880 2 9876543',
        address: 'Road 7, Baridhara, Dhaka 1212, Bangladesh',
      });
    }
    res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private (Admin)
exports.updateSettings = async (req, res, next) => {
  try {
    const settings = await SiteSettings.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/settings/stats
// @access  Private (Admin)
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProjects,
      featuredProjects,
      totalResearch,
      totalPublications,
      totalAwards,
      recentProjects,
    ] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ featured: true }),
      Research.countDocuments(),
      Publication.countDocuments(),
      Award.countDocuments(),
      Project.find().sort({ createdAt: -1 }).limit(5).select('title year category coverImage status'),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalProjects,
        featuredProjects,
        totalResearch,
        totalPublications,
        totalAwards,
      },
      recentProjects,
    });
  } catch (err) {
    next(err);
  }
};
