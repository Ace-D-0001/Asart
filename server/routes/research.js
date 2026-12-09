const express = require('express');
const router = express.Router();
const {
  getAllResearch,
  getResearchBySlug,
  createResearch,
  updateResearch,
  deleteResearch,
} = require('../controllers/researchController');
const { protect } = require('../middleware/auth');

router.route('/').get(getAllResearch).post(protect, createResearch);
router.route('/:slug').get(getResearchBySlug);
router.route('/:id').put(protect, updateResearch).delete(protect, deleteResearch);

module.exports = router;
