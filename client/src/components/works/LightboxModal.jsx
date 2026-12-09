import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const LightboxModal = ({
  isOpen,
  onClose,
  images = [],
  currentIndex = 0,
  onNext,
  onPrev,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 text-white select-none">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors z-20"
          aria-label="Close fullscreen gallery"
        >
          <X className="w-7 h-7 stroke-[1.5]" />
        </button>

        {/* Counter */}
        <div className="absolute top-6 left-6 text-xs font-mono text-white/60 tracking-widest z-20">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Prev Button */}
        {images.length > 1 && (
          <button
            onClick={onPrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 text-white/60 hover:text-white transition-colors z-20"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8 stroke-[1.5]" />
          </button>
        )}

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={onNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 text-white/60 hover:text-white transition-colors z-20"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8 stroke-[1.5]" />
          </button>
        )}

        {/* Main Image Display */}
        <div className="max-w-6xl max-h-[85vh] p-4 flex flex-col items-center justify-center">
          <motion.img
            key={currentImage?.url}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            src={currentImage?.url}
            alt={currentImage?.caption || currentImage?.altText || 'Architectural detail'}
            className="max-h-[75vh] max-w-full object-contain mx-auto"
          />

          {/* Caption */}
          {currentImage?.caption && (
            <p className="mt-4 text-xs sm:text-sm text-white/70 text-center font-normal max-w-2xl px-4">
              {currentImage.caption}
            </p>
          )}
        </div>
      </div>
    </AnimatePresence>
  );
};

export default LightboxModal;
