import React, { useState, useEffect } from 'react';
import { useSearchParams, useLocation, useNavigate, Link } from 'react-router-dom';
import {
  FolderKanban,
  Building2,
  Trophy,
  Library,
  Settings,
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Save,
  CheckCircle2,
  CloudUpload,
  Image as ImageIcon,
  X,
  Search,
} from 'lucide-react';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import ImageUploader from '../../components/admin/ImageUploader';
import { projectsAPI, studioAPI, awardsAPI, publicationsAPI, settingsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const DashboardPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const rawPath = location.pathname.replace('/admin', '').replace(/^\/+/, '');
  const pathTab = rawPath === 'settings' ? 'contact' : rawPath;
  const activeTab = searchParams.get('tab') || pathTab || 'works';

  const { success, error: toastError } = useToast();
  const [loading, setLoading] = useState(true);

  // Data states
  const [projects, setProjects] = useState([]);
  const [studio, setStudio] = useState(null);
  const [awards, setAwards] = useState([]);
  const [publications, setPublications] = useState([]);
  const [siteSettings, setSiteSettings] = useState(null);

  // Saving states
  const [savingStudio, setSavingStudio] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);

  // Works Modal state
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [savingProject, setSavingProject] = useState(false);
  const [projectForm, setProjectForm] = useState({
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

  // Award Modal state
  const [awardModalOpen, setAwardModalOpen] = useState(false);
  const [awardForm, setAwardForm] = useState({
    awardName: '',
    year: new Date().getFullYear(),
  });
  const [savingAward, setSavingAward] = useState(false);

  // Publication Modal state
  const [pubModalOpen, setPubModalOpen] = useState(false);
  const [pubForm, setPubForm] = useState({
    title: '',
    year: new Date().getFullYear(),
    publisher: '',
    coverImage: { url: '', publicId: '' },
  });
  const [savingPub, setSavingPub] = useState(false);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null); // { type: 'project'|'award'|'pub', id: string, name: string }
  const [deleting, setDeleting] = useState(false);

  // Search filter
  const [searchTerm, setSearchTerm] = useState('');

  // Initial data load
  const loadAllData = async () => {
    setLoading(true);
    try {
      const [projRes, studioRes, awardRes, pubRes, settRes] = await Promise.allSettled([
        projectsAPI.getAll(),
        studioAPI.get(),
        awardsAPI.getAll(),
        publicationsAPI.getAll(),
        settingsAPI.get(),
      ]);

      if (projRes.status === 'fulfilled' && projRes.value?.data?.success) {
        setProjects(projRes.value.data.data || []);
      }
      if (studioRes.status === 'fulfilled' && studioRes.value?.data?.success) {
        setStudio(studioRes.value.data.data || {});
      }
      if (awardRes.status === 'fulfilled' && awardRes.value?.data?.success) {
        setAwards(awardRes.value.data.data || []);
      }
      if (pubRes.status === 'fulfilled' && pubRes.value?.data?.success) {
        setPublications(pubRes.value.data.data || []);
      }
      if (settRes.status === 'fulfilled' && settRes.value?.data?.success) {
        setSiteSettings(settRes.value.data.data || {});
      }
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
    document.title = 'Studio CMS Control Center — ASADULLAH';
  }, []);

  const setTab = (tab) => {
    navigate(`/admin?tab=${tab}`);
  };

  // =========================================================================
  // 1. WORKS / PROJECTS HANDLERS
  // =========================================================================
  const openNewProjectModal = () => {
    setEditingProject(null);
    setProjectForm({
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
    setProjectModalOpen(true);
  };

  const openEditProjectModal = (proj) => {
    setEditingProject(proj);
    const existingGallery = (proj.gallery || []).map((g) => g.url).filter(Boolean);
    setProjectForm({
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
      galleryImages: existingGallery.length > 0 ? existingGallery : [''],
    });
    setProjectModalOpen(true);
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) {
      toastError('Project title is required.');
      return;
    }

    setSavingProject(true);
    try {
      const galleryPayload = projectForm.galleryImages
        .filter((url) => url && url.trim().length > 0)
        .map((url, idx) => ({
          url: url.trim(),
          order: idx + 1,
          type: 'gallery',
        }));

      const payload = {
        title: projectForm.title.trim(),
        year: Number(projectForm.year) || new Date().getFullYear(),
        location: projectForm.location.trim(),
        architects: projectForm.architects.trim(),
        client: projectForm.client.trim(),
        competitionStage: projectForm.competitionStage.trim(),
        category: projectForm.category,
        description: projectForm.description,
        coverImage: {
          url: projectForm.coverImage.url.trim() || projectForm.galleryImages[0] || '',
          publicId: projectForm.coverImage.publicId || '',
        },
        gallery: galleryPayload,
      };

      if (editingProject) {
        await projectsAPI.update(editingProject._id, payload);
        success(`Project "${projectForm.title}" updated.`);
      } else {
        await projectsAPI.create(payload);
        success(`Project "${projectForm.title}" added to Works.`);
      }

      setProjectModalOpen(false);
      const res = await projectsAPI.getAll();
      if (res.data?.success) setProjects(res.data.data);
    } catch (err) {
      toastError(err.message || 'Failed to save project.');
    } finally {
      setSavingProject(false);
    }
  };

  // =========================================================================
  // 2. STUDIO PROFILE HANDLERS
  // =========================================================================
  const handleSaveStudio = async (e) => {
    e.preventDefault();
    setSavingStudio(true);
    try {
      await studioAPI.update(studio);
      success('Studio profile and manifesto saved successfully.');
    } catch (err) {
      toastError(err.message || 'Failed to save studio profile.');
    } finally {
      setSavingStudio(false);
    }
  };

  // =========================================================================
  // 3. AWARDS HANDLERS
  // =========================================================================
  const handleSaveAward = async (e) => {
    e.preventDefault();
    if (!awardForm.awardName.trim()) {
      toastError('Award title is required.');
      return;
    }
    setSavingAward(true);
    try {
      await awardsAPI.create({
        awardName: awardForm.awardName.trim(),
        year: Number(awardForm.year) || new Date().getFullYear(),
      });
      success('Award citation added.');
      setAwardModalOpen(false);
      const res = await awardsAPI.getAll();
      if (res.data?.success) setAwards(res.data.data);
    } catch (err) {
      toastError(err.message || 'Failed to save award.');
    } finally {
      setSavingAward(false);
    }
  };

  // =========================================================================
  // 4. PUBLICATIONS HANDLERS
  // =========================================================================
  const handleSavePublication = async (e) => {
    e.preventDefault();
    if (!pubForm.title.trim()) {
      toastError('Publication title is required.');
      return;
    }
    setSavingPub(true);
    try {
      await publicationsAPI.create({
        title: pubForm.title.trim(),
        year: Number(pubForm.year) || new Date().getFullYear(),
        publisher: pubForm.publisher.trim(),
        coverImage: pubForm.coverImage,
      });
      success('Publication added.');
      setPubModalOpen(false);
      const res = await publicationsAPI.getAll();
      if (res.data?.success) setPublications(res.data.data);
    } catch (err) {
      toastError(err.message || 'Failed to save publication.');
    } finally {
      setSavingPub(false);
    }
  };

  // =========================================================================
  // 5. CONTACT & SETTINGS HANDLERS
  // =========================================================================
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await settingsAPI.update(siteSettings);
      success('Contact coordinates and studio settings saved.');
    } catch (err) {
      toastError(err.message || 'Failed to save settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  // =========================================================================
  // GLOBAL DELETE HANDLER
  // =========================================================================
  const confirmDelete = (type, id, name) => {
    setDeleteTarget({ type, id, name });
    setDeleteModalOpen(true);
  };

  const executeDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      if (deleteTarget.type === 'project') {
        await projectsAPI.delete(deleteTarget.id);
        setProjects((prev) => prev.filter((p) => p._id !== deleteTarget.id));
        success(`Project "${deleteTarget.name}" deleted.`);
      } else if (deleteTarget.type === 'award') {
        await awardsAPI.delete(deleteTarget.id);
        setAwards((prev) => prev.filter((a) => a._id !== deleteTarget.id));
        success(`Award citation removed.`);
      } else if (deleteTarget.type === 'pub') {
        await publicationsAPI.delete(deleteTarget.id);
        setPublications((prev) => prev.filter((p) => p._id !== deleteTarget.id));
        success(`Publication removed.`);
      }
      setDeleteModalOpen(false);
      setDeleteTarget(null);
    } catch (err) {
      toastError(err.message || 'Deletion failed.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center font-condensed">
        <Loader size="lg" text="Loading Studio CMS Workspace..." />
      </div>
    );
  }

  // Navigation tabs configuration
  const tabs = [
    { id: 'works', label: 'Works & Sliders', icon: FolderKanban, count: projects.length },
    { id: 'studio', label: 'Studio & Bio', icon: Building2 },
    { id: 'awards', label: 'Awards & Honors', icon: Trophy, count: awards.length },
    { id: 'publications', label: 'Publications', icon: Library, count: publications.length },
    { id: 'contact', label: 'Contact Coordinates', icon: Settings },
  ];

  return (
    <div className="space-y-8 font-condensed text-white">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER & STATUS BAR                                                */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-500 block mb-1">
            Studio CMS • One-Stop Control Hub
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            Asadullah Admin
          </h1>
          <p className="text-xs text-gray-400 font-light mt-0.5">
            Select any section below to update live content instantly.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1.5 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Cloudinary & DB Live</span>
          </div>

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-[0.15em] font-bold transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE SIMPLE TAB SWITCHER                                                */}
      {/* ========================================================================= */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 text-xs uppercase tracking-wider font-bold transition-all cursor-pointer border ${
                isActive
                  ? 'bg-white text-black border-white shadow-lg'
                  : 'bg-black text-gray-400 border-white/15 hover:text-white hover:border-white/40'
              }`}
            >
              <Icon className="w-4 h-4 stroke-[1.75]" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 border ${
                    isActive
                      ? 'bg-black text-white border-black'
                      : 'bg-white/10 text-gray-300 border-white/10'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: WORKS & SLIDERS (Super Simple Project Manager)                     */}
      {/* ========================================================================= */}
      {activeTab === 'works' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-950 p-4 border border-white/10">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder="Search works by title or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-black border border-white/20 text-xs text-white focus:outline-none focus:border-white"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/works"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-wider text-gray-400 hover:text-white flex items-center gap-1 border border-white/15 px-3 py-2"
              >
                <span>View Works Mosaic</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
              <button
                onClick={openNewProjectModal}
                className="flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-wider font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            </div>
          </div>

          {/* Project List */}
          <div className="border border-white/10 bg-black overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-neutral-950 border-b border-white/10 uppercase font-mono text-gray-400 tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Project Title</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Year</th>
                  <th className="py-3 px-4 text-center">Slider Slides</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                {projects
                  .filter((p) =>
                    searchTerm
                      ? p.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.location?.toLowerCase().includes(searchTerm.toLowerCase())
                      : true
                  )
                  .map((proj) => (
                    <tr key={proj._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-9 bg-neutral-900 border border-white/15 overflow-hidden flex-shrink-0">
                            {proj.coverImage?.url ? (
                              <img src={proj.coverImage.url} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-600">
                                <ImageIcon className="w-4 h-4" />
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="font-bold text-white block text-sm uppercase">
                              {proj.title}
                            </span>
                            <span className="text-[10px] text-gray-500 font-mono">
                              /{proj.slug}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-300">{proj.location || '—'}</td>
                      <td className="py-3 px-4 font-mono text-gray-400">{proj.year}</td>
                      <td className="py-3 px-4 text-center font-mono">
                        <span className="px-2 py-0.5 bg-white/10 text-gray-300 border border-white/10 text-[10px]">
                          {1 + (proj.gallery?.length || 0)} photos
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/works/${proj.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 text-gray-400 hover:text-white"
                            title="View Project Slider"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => openEditProjectModal(proj)}
                            className="p-1.5 text-gray-400 hover:text-white cursor-pointer"
                            title="Edit Project"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => confirmDelete('project', proj._id, proj.title)}
                            className="p-1.5 text-gray-400 hover:text-red-400 cursor-pointer"
                            title="Delete Project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: STUDIO & BIO (Principal, Portrait, Philosophy, Manifesto)          */}
      {/* ========================================================================= */}
      {activeTab === 'studio' && (
        <form onSubmit={handleSaveStudio} className="space-y-6 animate-fadeIn max-w-4xl">
          <div className="p-6 bg-neutral-950 border border-white/10 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400">
                Principal Architect & Portrait Visual
              </h2>
              <button
                type="submit"
                disabled={savingStudio}
                className="px-5 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savingStudio ? 'Saving...' : 'Save Studio'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                  Principal Name
                </label>
                <input
                  type="text"
                  value={studio?.principal?.name || 'Asadullah'}
                  onChange={(e) =>
                    setStudio({
                      ...studio,
                      principal: { ...studio?.principal, name: e.target.value },
                    })
                  }
                  className="w-full bg-black border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                  Title / Role
                </label>
                <input
                  type="text"
                  value={studio?.principal?.title || 'Principal Architect & Founder'}
                  onChange={(e) =>
                    setStudio({
                      ...studio,
                      principal: { ...studio?.principal, title: e.target.value },
                    })
                  }
                  className="w-full bg-black border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
            </div>

            {/* Portrait Photo */}
            <div className="pt-2 border-t border-white/10 space-y-3">
              <label className="block text-xs uppercase tracking-wider text-white font-bold">
                Architect Portrait Image
              </label>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {studio?.principal?.image?.url && (
                  <div className="w-24 h-32 bg-neutral-900 border border-white/20 overflow-hidden flex-shrink-0">
                    <img
                      src={studio.principal.image.url}
                      alt="Portrait"
                      className="w-full h-full object-cover filter grayscale contrast-125"
                    />
                  </div>
                )}
                <div className="flex-1 w-full space-y-2">
                  <input
                    type="text"
                    value={studio?.principal?.image?.url || ''}
                    onChange={(e) =>
                      setStudio({
                        ...studio,
                        principal: {
                          ...studio?.principal,
                          image: { ...studio?.principal?.image, url: e.target.value },
                        },
                      })
                    }
                    placeholder="Paste image URL (https://...) or upload below"
                    className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <ImageUploader
                    label="Upload portrait photo via Cloudinary:"
                    value={studio?.principal?.image?.url || ''}
                    onChange={(url, publicId) =>
                      setStudio({
                        ...studio,
                        principal: {
                          ...studio?.principal,
                          image: { url, publicId },
                        },
                      })
                    }
                    folder="studio"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Manifesto & Philosophy */}
          <div className="p-6 bg-neutral-950 border border-white/10 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400 border-b border-white/10 pb-3">
              Practice Manifesto & Philosophy
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Studio Quote Banner
              </label>
              <input
                type="text"
                value={
                  studio?.tagline ||
                  'Architecture is not a consumer commodity. It must be an ecological refuge rooted to place, climate, and geography.'
                }
                onChange={(e) => setStudio({ ...studio, tagline: e.target.value })}
                className="w-full bg-black border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Full Philosophy / Manifesto Text
              </label>
              <textarea
                rows={6}
                value={studio?.philosophy || ''}
                onChange={(e) => setStudio({ ...studio, philosophy: e.target.value })}
                placeholder="ASADULLAH is an internationally recognized architecture practice based in Dhaka, Bangladesh..."
                className="w-full bg-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white leading-relaxed"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingStudio}
            className="w-full py-3 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors"
          >
            {savingStudio ? 'Saving Changes...' : 'Save Studio Profile & Manifesto'}
          </button>
        </form>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: AWARDS & HONORS                                                    */}
      {/* ========================================================================= */}
      {activeTab === 'awards' && (
        <div className="space-y-6 animate-fadeIn max-w-4xl">
          <div className="flex items-center justify-between bg-neutral-950 p-4 border border-white/10">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                Honors & Citations Table
              </h2>
              <p className="text-xs text-gray-400 font-light">
                Manage the chronological list shown on the Awards section.
              </p>
            </div>
            <button
              onClick={() => {
                setAwardForm({ awardName: '', year: new Date().getFullYear() });
                setAwardModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-wider font-bold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Award</span>
            </button>
          </div>

          <div className="border border-white/10 bg-black overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-neutral-950 border-b border-white/10 uppercase font-mono text-gray-400 tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4 w-24">Year</th>
                  <th className="py-3 px-4">Award Citation / Honor</th>
                  <th className="py-3 px-4 text-right w-20">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                {awards.map((award) => (
                  <tr key={award._id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-mono text-gray-400">{award.year}</td>
                    <td className="py-3 px-4 text-white font-medium">{award.awardName || award.name}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => confirmDelete('award', award._id, award.awardName || award.name)}
                        className="p-1.5 text-gray-500 hover:text-red-400 cursor-pointer"
                        title="Delete Award"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: PUBLICATIONS                                                       */}
      {/* ========================================================================= */}
      {activeTab === 'publications' && (
        <div className="space-y-6 animate-fadeIn max-w-4xl">
          <div className="flex items-center justify-between bg-neutral-950 p-4 border border-white/10">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                Publications & Monographs
              </h2>
              <p className="text-xs text-gray-400 font-light">
                Manage books and catalogues shown on the Publications shelf.
              </p>
            </div>
            <button
              onClick={() => {
                setPubForm({
                  title: '',
                  year: new Date().getFullYear(),
                  publisher: '',
                  coverImage: { url: '', publicId: '' },
                });
                setPubModalOpen(true);
              }}
              className="flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-wider font-bold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Book</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {publications.map((pub) => (
              <div key={pub._id} className="p-4 border border-white/10 bg-neutral-950 flex gap-3 relative group">
                <div className="w-16 h-22 bg-black border border-white/15 overflow-hidden flex-shrink-0">
                  {pub.coverImage?.url ? (
                    <img src={pub.coverImage.url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                      <ImageIcon className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wide text-white line-clamp-1">
                      {pub.title}
                    </h4>
                    <span className="text-[11px] text-gray-400 block mt-0.5 font-mono">
                      {pub.publisher} • {pub.year}
                    </span>
                  </div>
                  <div className="pt-2">
                    <button
                      onClick={() => confirmDelete('pub', pub._id, pub.title)}
                      className="text-[10px] uppercase tracking-wider text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: CONTACT & SITE SETTINGS                                            */}
      {/* ========================================================================= */}
      {activeTab === 'contact' && (
        <form onSubmit={handleSaveSettings} className="space-y-6 animate-fadeIn max-w-4xl">
          <div className="p-6 bg-neutral-950 border border-white/10 space-y-5">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-gray-400 border-b border-white/10 pb-3">
              Studio Office Coordinates & Inquiry Emails
            </h2>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                Studio Physical Address
              </label>
              <textarea
                rows={3}
                value={
                  siteSettings?.address ||
                  'LV 1, HOUSE 40, ROAD 6A, DHANMONDI, DHAKA 1209, BANGLADESH'
                }
                onChange={(e) => setSiteSettings({ ...siteSettings, address: e.target.value })}
                className="w-full bg-black border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white uppercase font-mono"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                  Studio Telephone
                </label>
                <input
                  type="text"
                  value={siteSettings?.phone || '+880 2 911 1886'}
                  onChange={(e) => setSiteSettings({ ...siteSettings, phone: e.target.value })}
                  className="w-full bg-black border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
                  Inquiry Email
                </label>
                <input
                  type="email"
                  value={siteSettings?.email || 'office@asadullah.com'}
                  onChange={(e) => setSiteSettings({ ...siteSettings, email: e.target.value })}
                  className="w-full bg-black border border-white/20 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-white font-mono"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={savingSettings}
            className="w-full py-3 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors"
          >
            {savingSettings ? 'Saving Settings...' : 'Save Contact Coordinates'}
          </button>
        </form>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD / EDIT PROJECT (Works)                                         */}
      {/* ========================================================================= */}
      <Modal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        title={editingProject ? `Edit "${editingProject.title}"` : 'Add Architectural Project'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveProject} className="space-y-4 text-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1">Project Title *</label>
              <input
                type="text"
                required
                value={projectForm.title}
                onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                placeholder="e.g. Inheriting Wetness"
                className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1">Year / Stage *</label>
              <input
                type="text"
                required
                value={projectForm.year}
                onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                placeholder="e.g. 2019"
                className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1">Location</label>
              <input
                type="text"
                value={projectForm.location}
                onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                placeholder="e.g. Sharjah, UAE"
                className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1">Client</label>
              <input
                type="text"
                value={projectForm.client}
                onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })}
                placeholder="e.g. Sharjah Architecture Triennale"
                className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          {/* Cover image */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <label className="block text-xs uppercase text-white font-bold">Cover Photo (Slide 1)</label>
            <input
              type="text"
              value={projectForm.coverImage.url}
              onChange={(e) =>
                setProjectForm({
                  ...projectForm,
                  coverImage: { ...projectForm.coverImage, url: e.target.value },
                })
              }
              placeholder="Paste main image URL or upload below"
              className="w-full bg-black border border-white/20 px-3 py-1.5 text-xs text-white"
            />
            <ImageUploader
              label="Upload Cover via Cloudinary:"
              value={projectForm.coverImage.url}
              onChange={(url, publicId) =>
                setProjectForm({ ...projectForm, coverImage: { url, publicId } })
              }
              folder="works"
            />
          </div>

          {/* Additional Slides */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase text-white font-bold">Additional Slider Photos</label>
              <button
                type="button"
                onClick={() =>
                  setProjectForm((prev) => ({
                    ...prev,
                    galleryImages: [...prev.galleryImages, ''],
                  }))
                }
                className="text-[11px] uppercase tracking-wider text-white border border-white/20 px-2 py-0.5"
              >
                + Add Slide URL
              </button>
            </div>
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {projectForm.galleryImages.map((url, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-gray-500 w-5">#{idx + 2}</span>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => {
                      const updated = [...projectForm.galleryImages];
                      updated[idx] = e.target.value;
                      setProjectForm({ ...projectForm, galleryImages: updated });
                    }}
                    placeholder={`Slide ${idx + 2} URL (https://...)`}
                    className="flex-1 bg-black border border-white/20 px-2.5 py-1 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProjectForm((prev) => ({
                        ...prev,
                        galleryImages: prev.galleryImages.filter((_, i) => i !== idx),
                      }))
                    }
                    className="p-1 text-gray-500 hover:text-red-400"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Narrative */}
          <div className="pt-2 border-t border-white/10">
            <label className="block text-xs uppercase text-gray-400 mb-1">Narrative Story</label>
            <textarea
              rows={4}
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
              className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white font-mono leading-relaxed"
            />
          </div>

          <div className="pt-3 border-t border-white/15 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setProjectModalOpen(false)}
              className="px-4 py-2 border border-white/20 text-xs uppercase text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingProject}
              className="px-6 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-widest font-bold"
            >
              {savingProject ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
      </Modal>

      {/* ========================================================================= */}
      {/* MODAL: ADD AWARD                                                          */}
      {/* ========================================================================= */}
      <Modal
        isOpen={awardModalOpen}
        onClose={() => setAwardModalOpen(false)}
        title="Add Award & Recognition"
      >
        <form onSubmit={handleSaveAward} className="space-y-4 text-white">
          <div>
            <label className="block text-xs uppercase text-gray-400 mb-1">Year *</label>
            <input
              type="number"
              required
              value={awardForm.year}
              onChange={(e) => setAwardForm({ ...awardForm, year: e.target.value })}
              className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white font-mono"
            />
          </div>

          <div>
            <label className="block text-xs uppercase text-gray-400 mb-1">Award Citation / Honor *</label>
            <textarea
              rows={3}
              required
              value={awardForm.awardName}
              onChange={(e) => setAwardForm({ ...awardForm, awardName: e.target.value })}
              placeholder="e.g. Aga Khan Award for Architecture for Khudi Bari"
              className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setAwardModalOpen(false)}
              className="px-4 py-2 border border-white/20 text-xs uppercase text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingAward}
              className="px-6 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-widest font-bold"
            >
              {savingAward ? 'Saving...' : 'Save Award'}
            </button>
          </div>
        </form>
      </Modal>

      {/* ========================================================================= */}
      {/* MODAL: ADD PUBLICATION                                                    */}
      {/* ========================================================================= */}
      <Modal
        isOpen={pubModalOpen}
        onClose={() => setPubModalOpen(false)}
        title="Add Publication / Monograph"
      >
        <form onSubmit={handleSavePublication} className="space-y-4 text-white">
          <div>
            <label className="block text-xs uppercase text-gray-400 mb-1">Publication Title *</label>
            <input
              type="text"
              required
              value={pubForm.title}
              onChange={(e) => setPubForm({ ...pubForm, title: e.target.value })}
              placeholder="e.g. The Great Padma"
              className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1">Year</label>
              <input
                type="number"
                value={pubForm.year}
                onChange={(e) => setPubForm({ ...pubForm, year: e.target.value })}
                className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-xs uppercase text-gray-400 mb-1">Publisher</label>
              <input
                type="text"
                value={pubForm.publisher}
                onChange={(e) => setPubForm({ ...pubForm, publisher: e.target.value })}
                placeholder="e.g. ArchiTangle Berlin"
                className="w-full bg-black border border-white/20 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase text-gray-400 mb-1">Book Cover URL / Upload</label>
            <input
              type="text"
              value={pubForm.coverImage.url}
              onChange={(e) =>
                setPubForm({
                  ...pubForm,
                  coverImage: { ...pubForm.coverImage, url: e.target.value },
                })
              }
              placeholder="Paste cover image URL or upload below"
              className="w-full bg-black border border-white/20 px-3 py-2 text-xs text-white mb-2"
            />
            <ImageUploader
              label="Upload cover via Cloudinary:"
              value={pubForm.coverImage.url}
              onChange={(url, publicId) =>
                setPubForm({ ...pubForm, coverImage: { url, publicId } })
              }
              folder="publications"
            />
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setPubModalOpen(false)}
              className="px-4 py-2 border border-white/20 text-xs uppercase text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingPub}
              className="px-6 py-2 bg-white text-black hover:bg-gray-200 text-xs uppercase tracking-widest font-bold"
            >
              {savingPub ? 'Saving...' : 'Save Publication'}
            </button>
          </div>
        </form>
      </Modal>

      {/* ========================================================================= */}
      {/* MODAL: DELETE CONFIRMATION                                                */}
      {/* ========================================================================= */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <div className="space-y-4 text-white">
          <p className="text-sm text-gray-300 font-light">
            Are you sure you want to delete <strong className="text-white">"{deleteTarget?.name}"</strong>? This action cannot be undone.
          </p>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setDeleteModalOpen(false)}
              className="px-4 py-2 border border-white/20 text-xs uppercase text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={deleting}
              onClick={executeDelete}
              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs uppercase font-bold"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DashboardPage;
