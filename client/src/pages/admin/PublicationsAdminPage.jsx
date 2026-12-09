import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import ImageUploader from '../../components/admin/ImageUploader';
import { publicationsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const PublicationsAdminPage = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { success, error: toastError } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    author: 'Asadullah',
    publisher: '',
    year: new Date().getFullYear(),
    description: '',
    externalUrl: '',
    pdfUrl: '',
    coverImage: { url: '', publicId: '', altText: '' },
    featured: false,
  });

  const fetchPubs = async () => {
    setLoading(true);
    try {
      const res = await publicationsAPI.getAll();
      if (res.data?.success) {
        setPublications(res.data.data);
      }
    } catch (err) {
      toastError('Failed to load publications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPubs();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      author: 'Asadullah',
      publisher: '',
      year: new Date().getFullYear(),
      description: '',
      externalUrl: '',
      pdfUrl: '',
      coverImage: { url: '', publicId: '', altText: '' },
      featured: false,
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      author: item.author || '',
      publisher: item.publisher || '',
      year: item.year || new Date().getFullYear(),
      description: item.description || '',
      externalUrl: item.externalUrl || '',
      pdfUrl: item.pdfUrl || '',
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
        await publicationsAPI.update(editingItem._id, formData);
        success('Publication updated.');
      } else {
        await publicationsAPI.create(formData);
        success('Publication created.');
      }
      setModalOpen(false);
      fetchPubs();
    } catch (err) {
      toastError(err.message || 'Failed to save publication.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    setSubmitting(true);
    try {
      await publicationsAPI.delete(itemToDelete._id);
      success('Publication deleted.');
      setDeleteModalOpen(false);
      setItemToDelete(null);
      fetchPubs();
    } catch (err) {
      toastError(err.message || 'Failed to delete publication.');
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
            Publications & Monographs
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-fg-subtle mt-1">
            Manage books, critical anthologies, and exhibition journals
          </p>
        </div>

        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add Publication
        </Button>
      </div>

      {loading ? (
        <div className="py-20">
          <Loader size="lg" text="Loading Publications..." />
        </div>
      ) : publications.length === 0 ? (
        <EmptyState
          title="No publications found"
          description="Click the button above to add a monograph or architectural book."
          action={
            <Button variant="primary" icon={Plus} onClick={openCreateModal}>
              Add Publication
            </Button>
          }
        />
      ) : (
        <div className="bg-black border border-white/15 overflow-x-auto shadow-xl">
          <table className="w-full text-left text-xs font-condensed">
            <thead className="bg-neutral-900 border-b border-white/10 uppercase font-mono text-gray-400 tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Title</th>
                <th className="py-3.5 px-4">Year</th>
                <th className="py-3.5 px-4">Publisher</th>
                <th className="py-3.5 px-4">Author</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 font-normal">
              {publications.map((item) => (
                <tr key={item._id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-12 bg-neutral-900 border border-white/20 overflow-hidden flex-shrink-0">
                        {item.coverImage?.url ? (
                          <img src={item.coverImage.url} alt="" className="w-full h-full object-cover filter grayscale contrast-110" />
                        ) : (
                          <div className="w-full h-full bg-neutral-800" />
                        )}
                      </div>
                      <span className="font-bold text-white text-sm">{item.title}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-300">{item.year}</td>
                  <td className="py-3.5 px-4 text-gray-300">{item.publisher || '—'}</td>
                  <td className="py-3.5 px-4 text-gray-400">{item.author}</td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-gray-400 hover:text-white transition-colors"
                          title="Publisher link"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                        title="Edit publication"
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
                        title="Delete publication"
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
        title={editingItem ? 'Edit Publication' : 'Add Publication'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleFormChange}
            required={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Author / Contributor"
              name="author"
              value={formData.author}
              onChange={handleFormChange}
            />

            <Input
              label="Publisher"
              name="publisher"
              value={formData.publisher}
              onChange={handleFormChange}
              placeholder="e.g. Lars Müller Publishers"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Year"
              name="year"
              type="number"
              value={formData.year}
              onChange={handleFormChange}
              required={true}
            />

            <Input
              label="External / Purchase URL"
              name="externalUrl"
              value={formData.externalUrl}
              onChange={handleFormChange}
              placeholder="https://..."
            />
          </div>

          <ImageUploader
            label="Cover Image"
            value={formData.coverImage?.url || ''}
            onChange={handleCoverUpload}
            folder="publications"
          />

          <Input
            label="Description"
            name="description"
            type="textarea"
            value={formData.description}
            onChange={handleFormChange}
            rows={3}
          />

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              {editingItem ? 'Save Changes' : 'Create Publication'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Publication"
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

export default PublicationsAdminPage;
