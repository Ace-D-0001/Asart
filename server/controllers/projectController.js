const Project = require('../models/Project');
const { deleteImage } = require('../services/cloudinary');
const slugify = require('slugify');

// @desc    Get all projects with filters & sorting
// @route   GET /api/projects
// @access  Public
exports.getAllProjects = async (req, res, next) => {
  try {
    const { category, status, featured, year, search, limit } = req.query;

    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (status) {
      query.status = status;
    }

    if (featured !== undefined) {
      query.featured = featured === 'true';
    }

    if (year) {
      query.year = Number(year);
    }

    if (search && search.trim() !== '') {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    let queryBuilder = Project.find(query).sort({ sortOrder: 1, year: -1, createdAt: -1 });

    if (limit) {
      queryBuilder = queryBuilder.limit(Number(limit));
    }

    const projects = await queryBuilder;

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single project by slug or ID
// @route   GET /api/projects/:slug
// @access  Public
exports.getProjectBySlug = async (req, res, next) => {
  try {
    const identifier = req.params.slug;

    // Check if identifier is an ObjectId or slug
    let project;
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      project = await Project.findById(identifier);
    }
    if (!project) {
      project = await Project.findOne({ slug: identifier.toLowerCase() });
    }

    if (!project) {
      return res.status(404).json({
        success: false,
        message: `Project not found with identifier: ${identifier}`,
      });
    }

    // Get adjacent projects for next/previous navigation on project page
    const prevProject = await Project.findOne({
      year: { $lte: project.year },
      _id: { $ne: project._id },
    })
      .sort({ year: -1, sortOrder: 1 })
      .select('title slug year coverImage');

    const nextProject = await Project.findOne({
      year: { $gte: project.year },
      _id: { $ne: project._id },
    })
      .sort({ year: 1, sortOrder: -1 })
      .select('title slug year coverImage');

    res.status(200).json({
      success: true,
      data: project,
      navigation: {
        prev: prevProject,
        next: nextProject,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Private (Admin)
exports.createProject = async (req, res, next) => {
  try {
    const projectData = { ...req.body };

    if (!projectData.slug && projectData.title) {
      projectData.slug = slugify(projectData.title, { lower: true, strict: true });
    }

    // Check slug collision
    const existingSlug = await Project.findOne({ slug: projectData.slug });
    if (existingSlug) {
      projectData.slug = `${projectData.slug}-${Date.now().toString().slice(-4)}`;
    }

    const project = await Project.create(projectData);

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private (Admin)
exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: `Project not found with id: ${req.params.id}`,
      });
    }

    const updateData = { ...req.body };

    // If title changed and slug wasn't explicitly provided, regenerate slug
    if (updateData.title && updateData.title !== project.title && !updateData.slug) {
      updateData.slug = slugify(updateData.title, { lower: true, strict: true });
    }

    const updatedProject = await Project.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: updatedProject,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private (Admin)
exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: `Project not found with id: ${req.params.id}`,
      });
    }

    // Attempt cleanup of coverImage and gallery images
    try {
      if (project.coverImage && project.coverImage.publicId) {
        await deleteImage(project.coverImage.publicId);
      }
      if (project.gallery && project.gallery.length > 0) {
        for (const item of project.gallery) {
          if (item.publicId) {
            await deleteImage(item.publicId);
          }
        }
      }
    } catch (cleanupErr) {
      console.warn('[Project] Image cleanup warning:', cleanupErr.message);
    }

    await Project.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Project and associated images deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Reorder multiple projects
// @route   PUT /api/projects/reorder
// @access  Private (Admin)
exports.reorderProjects = async (req, res, next) => {
  try {
    const { items } = req.body; // Array of { id, sortOrder }

    if (!Array.isArray(items)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payload: items must be an array of { id, sortOrder }',
      });
    }

    const bulkOps = items.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { $set: { sortOrder: item.sortOrder } },
      },
    }));

    if (bulkOps.length > 0) {
      await Project.bulkWrite(bulkOps);
    }

    res.status(200).json({
      success: true,
      message: 'Projects reordered successfully.',
    });
  } catch (err) {
    next(err);
  }
};
