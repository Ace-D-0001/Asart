const mongoose = require('mongoose');

const SiteSettingsSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: 'ASADULLAH',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Architecture / Research / Design',
      trim: true,
    },
    logoText: {
      type: String,
      default: 'ASADULLAH',
      trim: true,
    },
    footerText: {
      type: String,
      default: '© 2026 ASADULLAH. All rights reserved.',
    },
    email: {
      type: String,
      default: 'info@asadullah.com',
      trim: true,
    },
    phone: {
      type: String,
      default: '+880 2 9876543',
      trim: true,
    },
    address: {
      type: String,
      default: 'Road 7, Baridhara, Dhaka 1212, Bangladesh',
      trim: true,
    },
    instagramUrl: {
      type: String,
      default: 'https://instagram.com',
      trim: true,
    },
    facebookUrl: {
      type: String,
      default: 'https://facebook.com',
      trim: true,
    },
    linkedinUrl: {
      type: String,
      default: 'https://linkedin.com',
      trim: true,
    },
    seoTitle: {
      type: String,
      default: 'ASADULLAH — Architecture / Research / Design',
    },
    seoDescription: {
      type: String,
      default:
        'ASADULLAH is a Dhaka-based contemporary architecture, research, and spatial design practice dedicated to climate-responsive, place-grounded, and material-honest architecture.',
    },
    heroImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      caption: { type: String, default: 'River Courtyard, Dhaka' },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SiteSettings', SiteSettingsSchema);
