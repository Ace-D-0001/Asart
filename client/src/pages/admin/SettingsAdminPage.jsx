import React, { useState, useEffect } from 'react';
import { Save, Key, ExternalLink } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import ImageUploader from '../../components/admin/ImageUploader';
import { settingsAPI, authAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { Link } from 'react-router-dom';

const SettingsAdminPage = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);

  // Password change state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const { success, error: toastError } = useToast();

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await settingsAPI.get();
        if (res.data?.success) {
          setSettings(res.data.data);
        }
      } catch (err) {
        toastError('Failed to load site settings.');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleHeroImageChange = (url, publicId) => {
    setSettings((prev) => ({
      ...prev,
      heroImage: {
        ...prev.heroImage,
        url,
        publicId,
      },
    }));
  };

  const handleHeroCaptionChange = (e) => {
    setSettings((prev) => ({
      ...prev,
      heroImage: {
        ...prev.heroImage,
        caption: e.target.value,
      },
    }));
  };

  const handleSubmitSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await settingsAPI.update(settings);
      success('Site settings and contact info saved successfully.');
    } catch (err) {
      toastError(err.message || 'Failed to update settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toastError('New passwords do not match.');
      return;
    }
    if (passwordForm.newPassword.length < 8) {
      toastError('Password must be at least 8 characters long.');
      return;
    }

    setUpdatingPassword(true);
    try {
      await authAPI.updatePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      success('Admin password updated successfully.');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toastError(err.message || 'Failed to update password.');
    } finally {
      setUpdatingPassword(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="py-20 text-center">
        <Loader size="lg" text="Loading Settings..." />
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-24 max-w-4xl font-condensed">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-gray-500 block mb-1">
            Configuration
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            Site Settings & Contact Coordinates
          </h1>
          <p className="text-xs text-gray-400 font-light mt-1">
            Manage branding, contact coordinates, Cloudinary hero assets, and security credentials.
          </p>
        </div>

        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border border-white/15 text-gray-300 hover:text-white text-xs uppercase tracking-wider transition-colors"
        >
          <span>View Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSubmitSettings} className="space-y-8">
        {/* Brand & Identity */}
        <div className="bg-black border border-white/15 p-6 sm:p-8 space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 border-b border-white/10 pb-3">
            1. Brand & Presentation
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Input
              label="Site / Practice Name"
              name="siteName"
              value={settings.siteName || ''}
              onChange={handleChange}
              required={true}
            />

            <Input
              label="Logo Display Text"
              name="logoText"
              value={settings.logoText || ''}
              onChange={handleChange}
              required={true}
            />

            <Input
              label="Tagline"
              name="tagline"
              value={settings.tagline || ''}
              onChange={handleChange}
              required={true}
            />
          </div>

          <Input
            label="Footer Copyright Line"
            name="footerText"
            value={settings.footerText || ''}
            onChange={handleChange}
          />
        </div>

        {/* Contact Coordinates */}
        <div className="bg-black border border-white/15 p-6 sm:p-8 space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 border-b border-white/10 pb-3">
            2. Contact Coordinates & Office Location
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Inquiry Email (Primary)"
              name="email"
              type="email"
              value={settings.email || ''}
              onChange={handleChange}
              placeholder="office@asadullah.com"
            />

            <Input
              label="Telephone / Studio Line"
              name="phone"
              value={settings.phone || ''}
              onChange={handleChange}
              placeholder="+880 2 911 1886"
            />
          </div>

          <Input
            label="Physical Studio Address (Displayed on Contact section)"
            name="address"
            type="textarea"
            value={settings.address || ''}
            onChange={handleChange}
            rows={3}
            placeholder="LV 1, HOUSE 40, ROAD 6A, DHANMONDI, DHAKA 1209, BANGLADESH"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
            <Input
              label="Instagram URL"
              name="instagramUrl"
              value={settings.instagramUrl || ''}
              onChange={handleChange}
            />

            <Input
              label="Facebook URL"
              name="facebookUrl"
              value={settings.facebookUrl || ''}
              onChange={handleChange}
            />

            <Input
              label="LinkedIn URL"
              name="linkedinUrl"
              value={settings.linkedinUrl || ''}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* SEO Tags */}
        <div className="bg-black border border-white/15 p-6 sm:p-8 space-y-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 border-b border-white/10 pb-3">
            3. Global SEO Metadata
          </h2>

          <Input
            label="Default SEO Title"
            name="seoTitle"
            value={settings.seoTitle || ''}
            onChange={handleChange}
          />

          <Input
            label="Default Meta Description"
            name="seoDescription"
            type="textarea"
            value={settings.seoDescription || ''}
            onChange={handleChange}
            rows={3}
          />
        </div>

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            variant="primary"
            loading={savingSettings}
            icon={Save}
            size="lg"
          >
            Save Site Settings
          </Button>
        </div>
      </form>

      {/* Admin Password Change Form */}
      <div className="bg-black border border-white/15 p-6 sm:p-8 space-y-6 mt-12">
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <Key className="w-4 h-4 text-white" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
            4. Change Admin Password
          </h2>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-5 max-w-md">
          <Input
            label="Current Password"
            name="currentPassword"
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) =>
              setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))
            }
            required={true}
          />

          <Input
            label="New Password"
            name="newPassword"
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) =>
              setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))
            }
            required={true}
            helperText="Minimum 8 characters"
          />

          <Input
            label="Confirm New Password"
            name="confirmPassword"
            type="password"
            value={passwordForm.confirmPassword}
            onChange={(e) =>
              setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
            }
            required={true}
          />

          <Button
            type="submit"
            variant="secondary"
            loading={updatingPassword}
            icon={Key}
          >
            Update Password
          </Button>
        </form>
      </div>
    </div>
  );
};

export default SettingsAdminPage;
