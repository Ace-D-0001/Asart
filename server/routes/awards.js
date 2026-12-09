const express = require('express');
const router = express.Router();
const {
  getAllAwards,
  getAwardById,
  createAward,
  updateAward,
  deleteAward,
} = require('../controllers/awardController');
const { protect } = require('../middleware/auth');

router.route('/').get(getAllAwards).post(protect, createAward);
router.route('/:id').get(getAwardById).put(protect, updateAward).delete(protect, deleteAward);

module.exports = router;
