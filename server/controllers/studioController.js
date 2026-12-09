const Studio = require('../models/Studio');

// @desc    Get Studio profile (singleton)
// @route   GET /api/studio
// @access  Public
exports.getStudio = async (req, res, next) => {
  try {
    let studio = await Studio.findOne();
    if (!studio) {
      studio = await Studio.create({
        title: 'ASADULLAH',
        subtitle: 'Architecture / Research / Design',
        introduction:
          'ASADULLAH is a Dhaka-based contemporary architecture, research, and spatial design practice dedicated to climate-responsive, place-grounded, and material-honest architecture.',
      });
    }
    res.status(200).json({
      success: true,
      data: studio,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update Studio profile
// @route   PUT /api/studio
// @access  Private (Admin)
exports.updateStudio = async (req, res, next) => {
  try {
    const studio = await Studio.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: studio,
    });
  } catch (err) {
    next(err);
  }
};
