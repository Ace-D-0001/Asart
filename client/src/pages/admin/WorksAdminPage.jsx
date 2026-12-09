import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, ExternalLink, Image, Check, X, Search, Sparkles } from 'lucide-react';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import ImageUploader from '../../components/admin/ImageUploader';
import { projectsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const WorksAdminPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Quick Add / Edit Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [saving, setSaving] = useState(false);
  
  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { success, error: toastError } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    year: new Date().getFullYear(),
    location: '',
    architects: 'Asadullah',
    client: '',
    competitionStage: '',
    category: 'Cultural',
    description: '',
    coverImage: { url: '', publicId: '' },
    galleryImages: [''], // URL list for slider
  });

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await projectsAPI.getAll();
      if (res.data?.success) {
        setProjects(res.data.data);
      }
    } catch (err) {
      toastError('Failed to load projects list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
    document.title = 'Manage Works — ASADULLAH CMS';
  }, []);

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      year: new Date().getFullYear(),
      location: 'Dhaka, Bangladesh',
      architects: 'Asadullah',
      client: 'Commission',
      competitionStage: String(new Date().getFullYear()),
      category: 'Cultural',
      description: '<p>A place-responsive architectural intervention exploring climate resilience, tectonic craftsmanship, and communal refuge in the Bengal Delta.</p>',
      coverImage: { url: '', publicId: '' },
      galleryImages: [''],
    });
    setModalOpen(true);
  };

  const openEditModal = (proj) => {
    setEditingProject(proj);
    const existingGalleryUrls = (proj.gallery || []).map((g) => g.url).filter(Boolean);
    setFormData({
      title: proj.title || '',
      year: proj.year || new Date().getFullYear(),
      location: proj.location || '',
      architects: proj.architects || 'Asadullah',
      client: proj.client || '',
      competitionStage: proj.competitionStage || String(proj.year || ''),
      category: proj.category || 'Cultural',
      description: proj.description || '',
      coverImage: {
        url: proj.coverImage?.url || '',
        publicId: proj.coverImage?.publicId || '',
      },
      galleryImages: existingGalleryUrls.length > 0 ? existingGalleryUrls : [''],
    });
    setModalOpen(true);
  };

  const handleAddGalleryUrl = () => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, ''],
    }));
  };

  const handleRemoveGalleryUrl = (index) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
    }));
  };

  const handleGalleryUrlChange = (index, value) => {
    setFormData((prev) => {
      const updated = [...prev.galleryImages];
      updated[index] = value;
      return { ...prev, galleryImages: updated };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toastError('Project title is required.');
      return;
    }

    setSaving(true);
    try {
      const galleryPayload = formData.galleryImages
        .filter((url) => url && url.trim().length > 0)
        .map((url, idx) => ({
          url: url.trim(),
          order: idx + 1,
          type: 'gallery',
        }));

      const payload = {
        title: formData.title.trim(),
        year: Number(formData.year) || new Date().getFullYear(),
        location: formData.location.trim(),
        architects: formData.architects.trim(),
        client: formData.client.trim(),
        competitionStage: formData.competitionStage.trim(),
        category: formData.category,
        description: formData.description,
        coverImage: {
          url: formData.coverImage.url.trim() || formData.galleryImages[0] || '',
          publicId: formData.coverImage.publicId || '',
        },
        gallery: galleryPayload,
      };

      if (editingProject) {
        await projectsAPI.update(editingProject._id, payload);
        success(`Project "${formData.title}" updated.`);
      } else {
        await projectsAPI.create(payload);
        success(`Project "${formData.title}" created successfully.`);
      }

      setModalOpen(false);
      fetchProjects();
    } catch (err) {
      toastError(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = (project) => {
    setProjectToDelete(project);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!projectToDelete) return;
    setDeleting(true);
    try {
      await projectsAPI.delete(projectToDelete._id);
      success(`"${projectToDelete.title}" deleted.`);
      setProjects((prev) => prev.filter((p) => p._id !== projectToDelete._id));
      setDeleteModalOpen(false);
      setProjectToDelete(null);
    } catch (err) {
      toastError(err.message || 'Failed to delete project.');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = projects.filter((p) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      p.title?.toLowerCase().includes(q) ||
      p.location?.toLowerCase().includes(q) ||
      String(p.year).includes(q)
    );
  });

  return (
    <div className="space-y-8 font-condensed">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-500 block mb-1">
            Portfolio Management
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            Works & Sliders
          </h1>
          <p className="text-xs text-gray-400 font-light mt-1">
            Add or edit projects shown on the Works scattered mosaic and full-screen image sliders.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/works"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-wider transition-colors border border-white/15"
          >
            <span>View Works Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 px-4 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2]" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Search & Stats Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-950 p-4 border border-white/10">
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search by title, location, year..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-black border border-white/20 text-xs text-white focus:outline-none focus:border-white transition-colors"
          />
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
          {filtered.length} of {projects.length} Works in Database
        </span>
      </div>

      {/* Projects Table */}
      {loading ? (
        <div className="py-20 text-center">
          <Loader size="lg" text="Loading Projects List..." />
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center border border-white/10 bg-black space-y-4">
          <p className="text-gray-400 text-sm">
            {searchTerm ? 'No projects match your search.' : 'No dynamic projects saved yet.'}
          </p>
          <button
            onClick={openCreateModal}
            className="px-5 py-2.5 bg-white text-black text-xs uppercase tracking-widest font-bold hover:bg-gray-200"
          >
            Add Your First Project
          </button>
        </div>
      ) : (
        <div className="border border-white/10 bg-black overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-neutral-950 border-b border-white/10 uppercase font-mono text-gray-400 tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Cover & Title</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Year</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4 text-center">Slider Images</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-light">
              {filtered.map((proj) => {
                const imgCount = 1 + (proj.gallery?.length || 0);
                return (
                  <tr key={proj._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-10 bg-neutral-900 border border-white/15 overflow-hidden flex-shrink-0">
                          {proj.coverImage?.url ? (
                            <img
                              src={proj.coverImage.url}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-600">
                              <Image className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div>
                          <span className="font-bold text-white block text-sm uppercase tracking-wide">
                            {proj.title}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">
                            /{proj.slug}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-gray-300">
                      {proj.location || '—'}
                    </td>

                    <td className="py-3.5 px-4 font-mono text-gray-400">
                      {proj.year}
                    </td>

                    <td className="py-3.5 px-4 text-gray-400 truncate max-w-xs">
                      {proj.client || '—'}
                    </td>

                    <td className="py-3.5 px-4 text-center font-mono text-gray-300">
                      <span className="px-2 py-0.5 bg-white/10 border border-white/10 text-[11px]">
                        {imgCount} slides
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/works/${proj.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-gray-400 hover:text-white transition-colors"
                          title="View live project slider"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEditModal(proj)}
                          className="p-1.5 text-gray-400 hover:text-white transition-colors"
                          title="Edit project"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => confirmDelete(proj)}
                          className="p-1.5 text-gray-400 hover:text-red-400 transition-colors"
                          title="Delete project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ========================================================================= */}
      {/* QUICK ADD / EDIT PROJECT MODAL (Simplified to only the essential fields)   */}
      {/* ========================================================================= */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProject ? `Edit "${editingProject.title}"` : 'Add New Architectural Project'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-5 text-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Inheriting Wetness"
                className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Year / Stage *
              </label>
              <input
                type="text"
                required
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                placeholder="e.g. 2019"
                className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Al Qasimiya School, Sharjah, UAE"
                className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Client / Commission
              </label>
              <input
                type="text"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                placeholder="e.g. Sharjah Architecture Triennale"
                className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Architects Design & Implementation
              </label>
              <input
                type="text"
                value={formData.architects}
                onChange={(e) => setFormData({ ...formData, architects: e.target.value })}
                placeholder="e.g. Asadullah"
                className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Architects Competition Stage
              </label>
              <input
                type="text"
                value={formData.competitionStage}
                onChange={(e) => setFormData({ ...formData, competitionStage: e.target.value })}
                placeholder="e.g. 2019"
                className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white font-mono"
              />
            </div>
          </div>

          {/* Primary Cover Image */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <label className="block text-xs uppercase tracking-wider text-gray-300 font-bold">
              Main Cover Photo (Slide 1)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.coverImage.url}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    coverImage: { ...formData.coverImage, url: e.target.value },
                  })
                }
                placeholder="Paste image URL (https://...) or upload below"
                className="flex-1 bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
              />
            </div>
            <ImageUploader
              label="Or upload cover photo via Cloudinary:"
              value={formData.coverImage.url}
              onChange={(url, publicId) =>
                setFormData({
                  ...formData,
                  coverImage: { url, publicId },
                })
              }
              folder="works"
            />
          </div>

          {/* Additional Slider Images */}
          <div className="pt-3 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-wider text-gray-300 font-bold">
                Additional Slides (Slider Gallery)
              </label>
              <button
                type="button"
                onClick={handleAddGalleryUrl}
                className="text-[11px] uppercase tracking-wider text-white hover:text-gray-300 flex items-center gap-1 border border-white/20 px-2 py-1"
              >
                <Plus className="w-3 h-3" />
                <span>Add Slide URL</span>
              </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {formData.galleryImages.map((url, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-gray-500 w-6 text-right">
                    #{idx + 2}
                  </span>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => handleGalleryUrlChange(idx, e.target.value)}
                    placeholder={`Slide ${idx + 2} image URL (https://...)`}
                    className="flex-1 bg-black border border-white/20 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveGalleryUrl(idx)}
                    className="p-1.5 text-gray-500 hover:text-red-400"
                    title="Remove Slide"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Project Narrative */}
          <div className="pt-3 border-t border-white/10">
            <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
              Project Narrative Story (HTML / Paragraphs)
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="<p>MTA initiated research on the lower Meghna region...</p>"
              className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white font-mono leading-relaxed"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-white/15 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 border border-white/20 text-xs uppercase tracking-wider text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-[0.2em] font-bold cursor-pointer"
            >
              {saving ? 'Saving Project...' : editingProject ? 'Update Project' : 'Save Project'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Project Deletion"
      >
        <div className="space-y-4 text-white">
          <p className="text-sm text-gray-300 font-light">
            Are you sure you want to delete <strong className="text-white">"{projectToDelete?.title}"</strong>? This will remove its presentation and records permanently.
          </p>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setDeleteModalOpen(false)}
              className="px-4 py-2 border border-white/20 text-xs uppercase tracking-wider text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={deleting}
              onClick={handleDelete}
              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-bold"
            >
              {deleting ? 'Deleting...' : 'Delete Permanently'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default WorksAdminPage;
