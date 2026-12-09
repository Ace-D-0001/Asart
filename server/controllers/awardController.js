const Award = require('../models/Award');

// @desc    Get all awards
// @route   GET /api/awards
// @access  Public
exports.getAllAwards = async (req, res, next) => {
  try {
    const { year } = req.query;
    const query = {};

    if (year) {
      query.year = Number(year);
    }

    const items = await Award.find(query).sort({ year: -1, sortOrder: 1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single award
// @route   GET /api/awards/:id
// @access  Public
exports.getAwardById = async (req, res, next) => {
  try {
    const item = await Award.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Award not found with id: ${req.params.id}`,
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

// @desc    Create award
// @route   POST /api/awards
// @access  Private (Admin)
exports.createAward = async (req, res, next) => {
  try {
    const item = await Award.create(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update award
// @route   PUT /api/awards/:id
// @access  Private (Admin)
exports.updateAward = async (req, res, next) => {
  try {
    const item = await Award.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Award not found with id: ${req.params.id}`,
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

// @desc    Delete award
// @route   DELETE /api/awards/:id
// @access  Private (Admin)
exports.deleteAward = async (req, res, next) => {
  try {
    const item = await Award.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `Award not found with id: ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Award deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};
