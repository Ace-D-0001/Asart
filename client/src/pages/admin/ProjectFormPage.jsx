import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Plus, X, ExternalLink } from 'lucide-react';
import Loader from '../../components/common/Loader';
import ImageUploader from '../../components/admin/ImageUploader';
import { projectsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const ProjectFormPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { success, error: toastError } = useToast();

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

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
    galleryImages: [''],
  });

  useEffect(() => {
    if (isEditing) {
      const fetchProject = async () => {
        try {
          const res = await projectsAPI.getBySlug(id);
          if (res.data?.success) {
            const p = res.data.data;
            const existingGallery = (p.gallery || []).map((g) => g.url).filter(Boolean);
            setFormData({
              title: p.title || '',
              year: p.year || new Date().getFullYear(),
              location: p.location || '',
              architects: p.architects || 'Asadullah',
              client: p.client || '',
              competitionStage: p.competitionStage || String(p.year || ''),
              category: p.category || 'Cultural',
              description: p.description || '',
              coverImage: {
                url: p.coverImage?.url || '',
                publicId: p.coverImage?.publicId || '',
              },
              galleryImages: existingGallery.length > 0 ? existingGallery : [''],
            });
          }
        } catch (err) {
          toastError('Failed to load project details.');
          navigate('/admin/works');
        } finally {
          setLoading(false);
        }
      };
      fetchProject();
    }
  }, [id, isEditing, navigate]);

  const handleAddSlide = () => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, ''],
    }));
  };

  const handleRemoveSlide = (idx) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== idx),
    }));
  };

  const handleSlideChange = (idx, val) => {
    setFormData((prev) => {
      const updated = [...prev.galleryImages];
      updated[idx] = val;
      return { ...prev, galleryImages: updated };
    });
  };

  const handleSubmit = async (e) => {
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

      if (isEditing) {
        await projectsAPI.update(id, payload);
        success(`Project "${formData.title}" updated.`);
      } else {
        await projectsAPI.create(payload);
        success(`Project "${formData.title}" created successfully.`);
      }

      navigate('/admin/works');
    } catch (err) {
      toastError(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <Loader size="lg" text="Loading Project Form..." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-condensed text-white">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-4">
          <Link
            to="/admin/works"
            className="p-2 border border-white/20 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
              {isEditing ? `Edit Project: ${formData.title}` : 'Add New Architectural Project'}
            </h1>
            <p className="text-xs text-gray-400 font-light mt-0.5">
              Fill in the specifications and slider images below.
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Project'}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Metadata */}
        <div className="p-6 bg-neutral-950 border border-white/10 space-y-5">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400 border-b border-white/10 pb-3">
            Project Specifications
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Inheriting Wetness"
                className="w-full bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Year / Stage *
              </label>
              <input
                type="text"
                required
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                placeholder="e.g. 2019"
                className="w-full bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Al Qasimiya School, Sharjah, UAE"
                className="w-full bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Client / Commission
              </label>
              <input
                type="text"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                placeholder="e.g. Sharjah Architecture Triennale"
                className="w-full bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Architects Design & Implementation
              </label>
              <input
                type="text"
                value={formData.architects}
                onChange={(e) => setFormData({ ...formData, architects: e.target.value })}
                placeholder="e.g. Asadullah"
                className="w-full bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5">
                Architects Competition Stage
              </label>
              <input
                type="text"
                value={formData.competitionStage}
                onChange={(e) => setFormData({ ...formData, competitionStage: e.target.value })}
                placeholder="e.g. 2019"
                className="w-full bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white font-mono"
              />
            </div>
          </div>
        </div>

        {/* Cover Photo & Slider Images */}
        <div className="p-6 bg-neutral-950 border border-white/10 space-y-5">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400 border-b border-white/10 pb-3">
            Image Slider Photos
          </h2>

          <div className="space-y-3">
            <label className="block text-xs uppercase tracking-wider text-white font-bold">
              Main Slide 1 (Cover Photo)
            </label>
            <input
              type="text"
              value={formData.coverImage.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  coverImage: { ...formData.coverImage, url: e.target.value },
                })
              }
              placeholder="Paste main image URL (https://...) or upload below"
              className="w-full bg-black border border-white/20 px-4 py-2 text-xs text-white focus:outline-none focus:border-white"
            />
            <ImageUploader
              label="Or upload file via Cloudinary:"
              value={formData.coverImage.url}
              onChange={(url, publicId) =>
                setFormData({ ...formData, coverImage: { url, publicId } })
              }
              folder="works"
            />
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-wider text-white font-bold">
                Additional Slides (Slide 2, Slide 3, etc.)
              </label>
              <button
                type="button"
                onClick={handleAddSlide}
                className="text-[11px] uppercase tracking-wider text-white hover:text-gray-300 flex items-center gap-1 border border-white/20 px-3 py-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add More Slides</span>
              </button>
            </div>

            <div className="space-y-2">
              {formData.galleryImages.map((url, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-gray-400 w-8 text-right">
                    #{idx + 2}
                  </span>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => handleSlideChange(idx, e.target.value)}
                    placeholder={`Slide ${idx + 2} image URL (https://...)`}
                    className="flex-1 bg-black border border-white/20 px-3.5 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSlide(idx)}
                    className="p-2 text-gray-500 hover:text-red-400"
                    title="Remove Slide"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Narrative Description */}
        <div className="p-6 bg-neutral-950 border border-white/10 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400 border-b border-white/10 pb-3">
            Project Narrative Story
          </h2>
          <textarea
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="<p>MTA initiated research on the lower Meghna region...</p>"
            className="w-full bg-black border border-white/20 px-4 py-3 text-xs text-white focus:outline-none focus:border-white font-mono leading-relaxed"
          />
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <Link
            to="/admin/works"
            className="px-5 py-2.5 border border-white/20 text-xs uppercase tracking-wider text-gray-400 hover:text-white"
          >
            Cancel & Return
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors"
          >
            {saving ? 'Saving Project...' : isEditing ? 'Update Project' : 'Save Project'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectFormPage;
