import React, { useState, useRef } from 'react';
import { Upload, X, Check, Image as ImageIcon } from 'lucide-react';
import { uploadAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const ImageUploader = ({
  label = 'Upload Image',
  value = '',
  onChange,
  folder = 'general',
  helperText = 'Recommended: WebP, JPG, or PNG up to 15MB',
  multiple = false,
  onMultipleUploaded = null,
}) => {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);
  const { success, error: toastError } = useToast();

  const handleFileUpload = async (files) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      if (multiple && onMultipleUploaded) {
        const formData = new FormData();
        Array.from(files).forEach((f) => formData.append('files', f));
        formData.append('folder', folder);

        const res = await uploadAPI.multiple(formData);
        if (res.data?.success) {
          success(`Uploaded ${res.data.count} images successfully.`);
          onMultipleUploaded(res.data.data);
        }
      } else {
        const file = files[0];
        const formData = new FormData();
        formData.append('file', file);
        formData.append('folder', folder);

        const res = await uploadAPI.single(formData);
        if (res.data?.success) {
          const item = res.data.data;
          success('Image uploaded successfully to Cloudinary.');
          onChange(item.url, item.publicId);
        }
      }
    } catch (err) {
      console.error('Upload failed:', err);
      toastError(err.message || 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs uppercase tracking-[0.15em] text-gray-400 font-medium">
        {label}
      </label>

      {/* If single image has value, show preview with remove */}
      {!multiple && value ? (
        <div className="relative group aspect-[16/9] w-full max-w-md bg-neutral-900 border border-white/20 overflow-hidden">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 bg-white text-black text-xs uppercase tracking-wider hover:bg-neutral-200 cursor-pointer font-bold"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={() => onChange('', '')}
              className="p-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 cursor-pointer"
              title="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Dropzone */
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed p-8 text-center cursor-pointer transition-colors duration-200 flex flex-col items-center justify-center ${
            dragOver
              ? 'border-white bg-neutral-800'
              : 'border-white/20 hover:border-white/50 bg-neutral-900/60'
          }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center space-y-2">
              <span className="w-6 h-6 border-2 border-white border-t-transparent animate-spin rounded-full" />
              <p className="text-xs uppercase tracking-wider text-white font-mono">
                Uploading to Cloudinary...
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <Upload className="w-6 h-6 text-gray-400 mx-auto stroke-[1.5]" />
              <p className="text-xs text-white font-medium">
                Click to browse or drag & drop image{multiple ? 's' : ''}
              </p>
              <p className="text-[11px] text-gray-500">{helperText}</p>
            </div>
          )}
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple={multiple}
        onChange={(e) => handleFileUpload(e.target.files)}
        className="hidden"
      />
    </div>
  );
};

export default ImageUploader;
