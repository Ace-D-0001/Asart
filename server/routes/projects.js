const express = require('express');
const router = express.Router();
const {
  getAllProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  reorderProjects,
} = require('../controllers/projectController');
const { protect } = require('../middleware/auth');

router.route('/').get(getAllProjects).post(protect, createProject);
router.route('/reorder').put(protect, reorderProjects);
router.route('/:slug').get(getProjectBySlug);
router.route('/:id').put(protect, updateProject).delete(protect, deleteProject);

module.exports = router;
