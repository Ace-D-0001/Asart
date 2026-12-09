const express = require('express');
const router = express.Router();
const {
  getAllPublications,
  getPublicationById,
  createPublication,
  updatePublication,
  deletePublication,
} = require('../controllers/publicationController');
const { protect } = require('../middleware/auth');

router.route('/').get(getAllPublications).post(protect, createPublication);
router
  .route('/:id')
  .get(getPublicationById)
  .put(protect, updatePublication)
  .delete(protect, deletePublication);

module.exports = router;
