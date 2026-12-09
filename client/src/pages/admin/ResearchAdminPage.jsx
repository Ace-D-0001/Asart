import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import ImageUploader from '../../components/admin/ImageUploader';
import { researchAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const ResearchAdminPage = () => {
  const [researchList, setResearchList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { success, error: toastError } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    year: new Date().getFullYear(),
    category: 'Delta Urbanism & Ecology',
    author: 'Asadullah & Research Group',
    excerpt: '',
    content: '',
    coverImage: { url: '', publicId: '', altText: '' },
    featured: false,
  });

  const fetchResearch = async () => {
    setLoading(true);
    try {
      const res = await researchAPI.getAll();
      if (res.data?.success) {
        setResearchList(res.data.data);
      }
    } catch (err) {
      toastError('Failed to load research articles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResearch();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      slug: '',
      year: new Date().getFullYear(),
      category: 'Delta Urbanism & Ecology',
      author: 'Asadullah & Research Group',
      excerpt: '',
      content: '',
      coverImage: { url: '', publicId: '', altText: '' },
      featured: false,
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      slug: item.slug || '',
      year: item.year || new Date().getFullYear(),
      category: item.category || '',
      author: item.author || '',
      excerpt: item.excerpt || '',
      content: item.content || '',
      coverImage: item.coverImage || { url: '', publicId: '', altText: '' },
      featured: Boolean(item.featured),
    });
    setModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleCoverUpload = (url, publicId) => {
    setFormData((prev) => ({
      ...prev,
      coverImage: { ...prev.coverImage, url, publicId },
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingItem) {
        await researchAPI.update(editingItem._id, formData);
        success('Research article updated.');
      } else {
        await researchAPI.create(formData);
        success('Research article created.');
      }
      setModalOpen(false);
      fetchResearch();
    } catch (err) {
      toastError(err.message || 'Failed to save research article.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    setSubmitting(true);
    try {
      await researchAPI.delete(itemToDelete._id);
      success('Research article deleted.');
      setDeleteModalOpen(false);
      setItemToDelete(null);
      fetchResearch();
    } catch (err) {
      toastError(err.message || 'Failed to delete article.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <h1 className="font-display text-3xl text-fg font-normal tracking-tight">
            Spatial Research
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-fg-subtle mt-1">
            Manage research papers, field investigations, and essays
          </p>
        </div>

        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add Research Study
        </Button>
      </div>

      {loading ? (
        <div className="py-20">
          <Loader size="lg" text="Loading Research Catalog..." />
        </div>
      ) : researchList.length === 0 ? (
        <EmptyState
          title="No research studies found"
          description="Click the button above to add your first spatial study or essay."
          action={
            <Button variant="primary" icon={Plus} onClick={openCreateModal}>
              Add Research Study
            </Button>
          }
        />
      ) : (
        <div className="bg-bg border border-border overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-bg-alt border-b border-border uppercase font-mono text-fg-subtle tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Research Title</th>
                <th className="py-3 px-4">Year</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-normal">
              {researchList.map((item) => (
                <tr key={item._id} className="hover:bg-bg-alt/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-9 bg-bg-alt border border-border overflow-hidden flex-shrink-0">
                        {item.coverImage?.url ? (
                          <img src={item.coverImage.url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-neutral-200" />
                        )}
                      </div>
                      <span className="font-medium text-fg text-sm">{item.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono">{item.year}</td>
                  <td className="py-3 px-4 text-fg-muted">{item.category}</td>
                  <td className="py-3 px-4 text-fg-subtle">{item.author}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <a
                        href={`/research/${item.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-fg-subtle hover:text-fg"
                        title="View live study"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-fg-subtle hover:text-fg"
                        title="Edit article"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setItemToDelete(item);
                          setDeleteModalOpen(true);
                        }}
                        className="p-1.5 text-red-500 hover:text-red-700"
                        title="Delete article"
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
      )}

      {/* Edit / Create Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Research Study' : 'New Research Study'}
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSave} className="space-y-5">
          <Input
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleFormChange}
            required={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Year"
              name="year"
              type="number"
              value={formData.year}
              onChange={handleFormChange}
              required={true}
            />

            <Input
              label="Category"
              name="category"
              value={formData.category}
              onChange={handleFormChange}
              placeholder="e.g. Delta Urbanism"
            />

            <Input
              label="Author / Contributors"
              name="author"
              value={formData.author}
              onChange={handleFormChange}
            />
          </div>

          <ImageUploader
            label="Cover Image"
            value={formData.coverImage?.url || ''}
            onChange={handleCoverUpload}
            folder="research"
          />

          <Input
            label="Abstract / Excerpt"
            name="excerpt"
            type="textarea"
            value={formData.excerpt}
            onChange={handleFormChange}
            rows={3}
            required={true}
          />

          <Input
            label="Longform Study Content (HTML supported)"
            name="content"
            type="textarea"
            value={formData.content}
            onChange={handleFormChange}
            rows={8}
            helperText="HTML tags: <p>, <h3>, <blockquote>, <ul>, <li>"
          />

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              {editingItem ? 'Save Changes' : 'Publish Study'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Research Study"
      >
        <div className="space-y-4">
          <p className="text-sm text-fg-muted">
            Are you sure you want to delete <strong className="text-fg">"{itemToDelete?.title}"</strong>?
          </p>
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" loading={submitting} onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ResearchAdminPage;
