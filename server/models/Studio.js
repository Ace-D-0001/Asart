const mongoose = require('mongoose');

const StudioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: 'ASADULLAH',
      trim: true,
    },
    subtitle: {
      type: String,
      default: 'Architecture / Research / Design',
      trim: true,
    },
    introduction: {
      type: String,
      default: '',
    },
    fullDescription: {
      type: String,
      default: '',
    },
    philosophy: {
      type: String,
      default: '',
    },
    approach: {
      type: String,
      default: '',
    },
    principal: {
      name: {
        type: String,
        default: 'Asadullah',
      },
      role: {
        type: String,
        default: 'Principal Architect & Founder',
      },
      bio: {
        type: String,
        default: '',
      },
      image: {
        url: { type: String, default: '' },
        publicId: { type: String, default: '' },
        altText: { type: String, default: 'Asadullah - Principal Architect' },
      },
    },
    teamDescription: {
      type: String,
      default: '',
    },
    researchDescription: {
      type: String,
      default: '',
    },
    contactDescription: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Studio', StudioSchema);
