import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { awardsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const AwardsAdminPage = () => {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { success, error: toastError } = useToast();

  const [formData, setFormData] = useState({
    awardName: '',
    project: '',
    organization: '',
    year: new Date().getFullYear(),
    description: '',
    externalUrl: '',
  });

  const fetchAwards = async () => {
    setLoading(true);
    try {
      const res = await awardsAPI.getAll();
      if (res.data?.success) {
        setAwards(res.data.data);
      }
    } catch (err) {
      toastError('Failed to load awards.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAwards();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      awardName: '',
      project: '',
      organization: '',
      year: new Date().getFullYear(),
      description: '',
      externalUrl: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      awardName: item.awardName || '',
      project: item.project || '',
      organization: item.organization || '',
      year: item.year || new Date().getFullYear(),
      description: item.description || '',
      externalUrl: item.externalUrl || '',
    });
    setModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingItem) {
        await awardsAPI.update(editingItem._id, formData);
        success('Award updated.');
      } else {
        await awardsAPI.create(formData);
        success('Award added.');
      }
      setModalOpen(false);
      fetchAwards();
    } catch (err) {
      toastError(err.message || 'Failed to save award.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    setSubmitting(true);
    try {
      await awardsAPI.delete(itemToDelete._id);
      success('Award removed.');
      setDeleteModalOpen(false);
      setItemToDelete(null);
      fetchAwards();
    } catch (err) {
      toastError(err.message || 'Failed to delete award.');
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
            Awards & Honors
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-fg-subtle mt-1">
            Manage honors, competitions, and institutional citations
          </p>
        </div>

        <Button variant="primary" icon={Plus} onClick={openCreateModal}>
          Add Honor / Award
        </Button>
      </div>

      {loading ? (
        <div className="py-20">
          <Loader size="lg" text="Loading Awards..." />
        </div>
      ) : awards.length === 0 ? (
        <EmptyState
          title="No awards logged yet"
          description="Click the button above to record an architectural award or prize."
          action={
            <Button variant="primary" icon={Plus} onClick={openCreateModal}>
              Add Award
            </Button>
          }
        />
      ) : (
        <div className="bg-black border border-white/15 overflow-x-auto shadow-xl">
          <table className="w-full text-left text-xs font-condensed">
            <thead className="bg-neutral-900 border-b border-white/10 uppercase font-mono text-gray-400 tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Award Citation</th>
                <th className="py-3.5 px-4">Year</th>
                <th className="py-3.5 px-4">Project</th>
                <th className="py-3.5 px-4">Organization</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 font-normal">
              {awards.map((item) => (
                <tr key={item._id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white text-sm">
                    {item.awardName}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-300">{item.year}</td>
                  <td className="py-3.5 px-4 text-gray-300">{item.project || '—'}</td>
                  <td className="py-3.5 px-4 text-gray-400">{item.organization || '—'}</td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 text-gray-400 hover:text-white transition-colors"
                          title="Citation link"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="p-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                        title="Edit citation"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setItemToDelete(item);
                          setDeleteModalOpen(true);
                        }}
                        className="p-1.5 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                        title="Delete citation"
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
        title={editingItem ? 'Edit Award' : 'Add Award'}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Award Title"
            name="awardName"
            value={formData.awardName}
            onChange={handleFormChange}
            placeholder="e.g. Aga Khan Award for Architecture"
            required={true}
          />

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
              label="Related Project"
              name="project"
              value={formData.project}
              onChange={handleFormChange}
              placeholder="e.g. River Courtyard"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Awarding Organization"
              name="organization"
              value={formData.organization}
              onChange={handleFormChange}
              placeholder="e.g. Aga Khan Trust for Culture"
            />

            <Input
              label="External Link / Citation"
              name="externalUrl"
              value={formData.externalUrl}
              onChange={handleFormChange}
              placeholder="https://..."
            />
          </div>

          <Input
            label="Citation Description"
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
              {editingItem ? 'Save Changes' : 'Record Award'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Award"
      >
        <div className="space-y-4">
          <p className="text-sm text-fg-muted">
            Are you sure you want to delete <strong className="text-fg">"{itemToDelete?.awardName}"</strong>?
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

export default AwardsAdminPage;
