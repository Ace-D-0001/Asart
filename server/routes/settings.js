const express = require('express');
const router = express.Router();
const {
  getSettings,
  updateSettings,
  getDashboardStats,
} = require('../controllers/settingsController');
const { protect } = require('../middleware/auth');

router.route('/').get(getSettings).put(protect, updateSettings);
router.route('/stats').get(protect, getDashboardStats);

module.exports = router;
