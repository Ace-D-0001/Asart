const mongoose = require('mongoose');
const slugify = require('slugify');

const ProjectImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
    caption: { type: String, default: '' },
    altText: { type: String, default: '' },
    order: { type: Number, default: 0 },
    type: {
      type: String,
      enum: ['gallery', 'drawing'],
      default: 'gallery',
    },
  },
  { _id: true }
);

const ProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    year: {
      type: Number,
      required: [true, 'Year is required'],
      min: 1900,
      max: 2100,
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      enum: [
        'Residential',
        'Cultural',
        'Institutional',
        'Community',
        'Commercial',
        'Religious',
        'Research',
        'Installation',
        'Competition',
        'Other',
      ],
      default: 'Cultural',
    },
    projectType: {
      type: String,
      default: '',
      trim: true,
    },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Competition', 'Concept', 'Under Construction'],
      default: 'Completed',
    },
    architects: {
      type: String,
      default: 'ASADULLAH Architects',
      trim: true,
    },
    client: {
      type: String,
      default: '',
      trim: true,
    },
    competitionStage: {
      type: String,
      default: '',
      trim: true,
    },
    designStage: {
      type: String,
      default: '',
      trim: true,
    },
    implementationStage: {
      type: String,
      default: '',
      trim: true,
    },
    area: {
      type: String,
      default: '',
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    concept: {
      type: String,
      default: '',
    },
    coverImage: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
      caption: { type: String, default: '' },
      altText: { type: String, default: '' },
    },
    gallery: [ProjectImageSchema],
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for drawings only
ProjectSchema.virtual('drawings').get(function () {
  if (!this.gallery) return [];
  return this.gallery.filter((img) => img.type === 'drawing');
});

// Auto-generate slug before saving if not provided
ProjectSchema.pre('validate', function (next) {
  if (!this.slug && this.title) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

// Compound indexes
ProjectSchema.index({ year: -1, sortOrder: 1 });
ProjectSchema.index({ category: 1 });

module.exports = mongoose.model('Project', ProjectSchema);
