const Publication = require('../models/Publication');

// @desc    Get all publications
// @route   GET /api/publications
// @access  Public
exports.getAllPublications = async (req, res, next) => {
  try {
    const { featured, year } = req.query;
    const query = {};

    if (featured !== undefined) {
      query.featured = featured === 'true';
    }

    if (year) {
      query.year = Number(year);
    }

    const items = await Publication.find(query).sort({ sortOrder: 1, year: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single publication
// @route   GET /api/publications/:id
// @access  Public
exports.getPublicationById = async (req, res, next) => {
  try {
    const item = await Publication.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Publication not found with id: ${req.params.id}`,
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

// @desc    Create publication
// @route   POST /api/publications
// @access  Private (Admin)
exports.createPublication = async (req, res, next) => {
  try {
    const item = await Publication.create(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update publication
// @route   PUT /api/publications/:id
// @access  Private (Admin)
exports.updatePublication = async (req, res, next) => {
  try {
    const item = await Publication.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Publication not found with id: ${req.params.id}`,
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

// @desc    Delete publication
// @route   DELETE /api/publications/:id
// @access  Private (Admin)
exports.deletePublication = async (req, res, next) => {
  try {
    const item = await Publication.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Publication not found with id: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Publication deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};
