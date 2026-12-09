const Research = require('../models/Research');
const slugify = require('slugify');

// @desc    Get all research articles
// @route   GET /api/research
// @access  Public
exports.getAllResearch = async (req, res, next) => {
  try {
    const { featured, limit } = req.query;
    const query = {};

    if (featured !== undefined) {
      query.featured = featured === 'true';
    }

    let queryBuilder = Research.find(query).sort({ sortOrder: 1, year: -1, createdAt: -1 });

    if (limit) {
      queryBuilder = queryBuilder.limit(Number(limit));
    }

    const items = await queryBuilder;

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get research by slug or id
// @route   GET /api/research/:slug
// @access  Public
exports.getResearchBySlug = async (req, res, next) => {
  try {
    const identifier = req.params.slug;
    let item;

    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      item = await Research.findById(identifier);
    }
    if (!item) {
      item = await Research.findOne({ slug: identifier.toLowerCase() });
    }

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Research article not found with identifier: ${identifier}`,
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create research article
// @route   POST /api/research
// @access  Private (Admin)
exports.createResearch = async (req, res, next) => {
  try {
    const data = { ...req.body };
    if (!data.slug && data.title) {
      data.slug = slugify(data.title, { lower: true, strict: true });
    }

    const existingSlug = await Research.findOne({ slug: data.slug });
    if (existingSlug) {
      data.slug = `${data.slug}-${Date.now().toString().slice(-4)}`;
    }

    const item = await Research.create(data);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update research article
// @route   PUT /api/research/:id
// @access  Private (Admin)
exports.updateResearch = async (req, res, next) => {
  try {
    const updateData = { ...req.body };
    if (updateData.title && !updateData.slug) {
      updateData.slug = slugify(updateData.title, { lower: true, strict: true });
    }

    const item = await Research.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Research not found with id: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete research article
// @route   DELETE /api/research/:id
// @access  Private (Admin)
exports.deleteResearch = async (req, res, next) => {
  try {
    const item = await Research.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Research not found with id: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Research article deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};
