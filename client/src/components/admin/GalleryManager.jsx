import React from 'react';
import { ArrowUp, ArrowDown, Trash2, Image as ImageIcon } from 'lucide-react';
import ImageUploader from './ImageUploader';

const GalleryManager = ({ gallery = [], onChange }) => {
  const handleMultipleUploaded = (uploadedFiles) => {
    const newItems = uploadedFiles.map((file, idx) => ({
      url: file.url,
      publicId: file.publicId,
      caption: '',
      altText: '',
      order: gallery.length + idx + 1,
      type: 'gallery',
    }));
    onChange([...gallery, ...newItems]);
  };

  const handleUpdateItem = (index, field, value) => {
    const updated = [...gallery];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleDeleteItem = (index) => {
    const updated = gallery.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleMove = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= gallery.length) return;

    const updated = [...gallery];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="border border-border p-4 bg-bg">
        <ImageUploader
          label="Add Images to Gallery / Drawings"
          multiple={true}
          folder="projects"
          onMultipleUploaded={handleMultipleUploaded}
          helperText="Upload multiple architectural photos or drawing diagrams at once"
        />
      </div>

      {gallery.length > 0 && (
        <div className="space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-fg-subtle block">
            Gallery Items ({gallery.length})
          </span>

          <div className="space-y-3">
            {gallery.map((item, index) => (
              <div
                key={item._id || index}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 bg-bg-alt border border-border"
              >
                {/* Thumbnail */}
                <div className="w-20 h-16 bg-white border border-border overflow-hidden flex-shrink-0">
                  <img
                    src={item.url}
                    alt={item.caption || 'Thumbnail'}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Form fields */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-3 w-full">
                  <div className="sm:col-span-6">
                    <input
                      type="text"
                      placeholder="Caption / Description..."
                      value={item.caption || ''}
                      onChange={(e) => handleUpdateItem(index, 'caption', e.target.value)}
                      className="w-full px-2.5 py-1 text-xs bg-bg border border-border text-fg focus:outline-none focus:border-fg"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <select
                      value={item.type || 'gallery'}
                      onChange={(e) => handleUpdateItem(index, 'type', e.target.value)}
                      className="w-full px-2 py-1 text-xs bg-bg border border-border text-fg focus:outline-none focus:border-fg uppercase tracking-wider"
                    >
                      <option value="gallery">Photograph</option>
                      <option value="drawing">Drawing / Plan</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3 flex items-center justify-end gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => handleMove(index, -1)}
                      className="p-1.5 text-fg-subtle hover:text-fg disabled:opacity-30 disabled:hover:text-fg-subtle"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={index === gallery.length - 1}
                      onClick={() => handleMove(index, 1)}
                      className="p-1.5 text-fg-subtle hover:text-fg disabled:opacity-30 disabled:hover:text-fg-subtle"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(index)}
                      className="p-1.5 text-red-500 hover:text-red-700 ml-2"
                      title="Delete Image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryManager;
