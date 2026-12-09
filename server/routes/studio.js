const express = require('express');
const router = express.Router();
const { getStudio, updateStudio } = require('../controllers/studioController');
const { protect } = require('../middleware/auth');

router.route('/').get(getStudio).put(protect, updateStudio);

module.exports = router;
