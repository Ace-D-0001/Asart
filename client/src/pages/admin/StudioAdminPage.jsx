import React, { useState, useEffect } from 'react';
import { Save, ArrowUpRight } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import ImageUploader from '../../components/admin/ImageUploader';
import { studioAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Link } from 'react-router-dom';

const StudioAdminPage = () => {
  const [studio, setStudio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { success, error: toastError } = useToast();

  useEffect(() => {
    const fetchStudio = async () => {
      try {
        const res = await studioAPI.get();
        if (res.data?.success) {
          setStudio(res.data.data);
        }
      } catch (err) {
        toastError('Failed to load studio details.');
      } finally {
        setLoading(false);
      }
    };
    fetchStudio();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudio((prev) => ({ ...prev, [name]: value }));
  };

  const handlePrincipalChange = (field, value) => {
    setStudio((prev) => ({
      ...prev,
      principal: {
        ...prev.principal,
        [field]: value,
      },
    }));
  };

  const handlePrincipalImageChange = (url, publicId) => {
    setStudio((prev) => ({
      ...prev,
      principal: {
        ...prev.principal,
        image: {
          ...prev.principal?.image,
          url,
          publicId,
        },
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await studioAPI.update(studio);
      success('Studio profile updated successfully.');
    } catch (err) {
      toastError(err.message || 'Failed to update studio profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !studio) {
    return (
      <div className="py-20 text-center">
        <Loader size="lg" text="Loading Studio Profile Editor..." />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-20 max-w-5xl font-condensed">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-500 block mb-1">
            Section Editor
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            Studio Profile & Manifesto
          </h1>
          <p className="text-xs text-gray-400 font-light mt-1">
            Edit practice statement, founder biography, and Cloudinary portrait photo.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/#studio-section"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border border-white/15 text-gray-300 hover:text-white text-xs uppercase tracking-wider transition-colors"
          >
            <span>Preview Section</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <Button
            type="submit"
            variant="primary"
            loading={saving}
            icon={Save}
          >
            Save Studio Profile
          </Button>
        </div>
      </div>

      {/* Basic Title & Subtitle */}
      <div className="bg-black border border-white/15 p-6 sm:p-8 space-y-6">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 border-b border-white/10 pb-3">
          1. Practice Identity
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Input
            label="Studio Name"
            name="title"
            value={studio.title || ''}
            onChange={handleChange}
            required={true}
          />

          <Input
            label="Practice Tagline"
            name="subtitle"
            value={studio.subtitle || ''}
            onChange={handleChange}
            required={true}
          />
        </div>

        <Input
          label="Homepage Practice Statement / Manifesto Excerpt"
          name="introduction"
          type="textarea"
          value={studio.introduction || ''}
          onChange={handleChange}
          rows={5}
          helperText="Featured on the studio intro banner and homepage"
        />
      </div>

      {/* Principal Architect Section */}
      <div className="bg-black border border-white/15 p-6 sm:p-8 space-y-6">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 border-b border-white/10 pb-3">
          2. Principal Architect & Portrait (Cloudinary)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <ImageUploader
              label="Principal Portrait Photo (Cloudinary)"
              value={studio.principal?.image?.url || ''}
              onChange={handlePrincipalImageChange}
              folder="studio"
              helperText="Upload high-res monochrome architectural portrait to Cloudinary"
            />
          </div>

          <div className="md:col-span-7 space-y-5">
            <Input
              label="Principal Full Name"
              name="principalName"
              value={studio.principal?.name || ''}
              onChange={(e) => handlePrincipalChange('name', e.target.value)}
            />

            <Input
              label="Role / Title"
              name="principalRole"
              value={studio.principal?.role || ''}
              onChange={(e) => handlePrincipalChange('role', e.target.value)}
            />

            <Input
              label="Biographical Note & Background"
              name="principalBio"
              type="textarea"
              value={studio.principal?.bio || ''}
              onChange={(e) => handlePrincipalChange('bio', e.target.value)}
              rows={5}
            />
          </div>
        </div>
      </div>

      {/* Longform Editorial Texts */}
      <div className="bg-black border border-white/15 p-6 sm:p-8 space-y-6">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 border-b border-white/10 pb-3">
          3. Longform Architectural Ethos
        </h2>

        <Input
          label="Full Practice Overview"
          name="fullDescription"
          type="textarea"
          value={studio.fullDescription || ''}
          onChange={handleChange}
          rows={5}
        />

        <Input
          label="Architectural Philosophy"
          name="philosophy"
          type="textarea"
          value={studio.philosophy || ''}
          onChange={handleChange}
          rows={5}
          helperText="Ethos on climate response, local craftsmanship, space, and daylight..."
        />

        <Input
          label="Approach & Studio Methodology"
          name="approach"
          type="textarea"
          value={studio.approach || ''}
          onChange={handleChange}
          rows={4}
          helperText="Process model, field research, and sustainable materiality..."
        />
      </div>

      {/* Bottom Save Button */}
      <div className="flex justify-end pt-4">
        <Button
          type="submit"
          variant="primary"
          loading={saving}
          icon={Save}
          size="lg"
        >
          Save Studio Profile
        </Button>
      </div>
    </form>
  );
};

export default StudioAdminPage;
