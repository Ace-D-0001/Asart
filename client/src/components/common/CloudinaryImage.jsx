import React, { useState } from 'react';

/**
 * Builds an optimized Cloudinary URL or returns original URL if external/local
 */
export const getOptimizedImageUrl = (url, { width, height, crop = 'fill', quality = 'auto' } = {}) => {
  if (!url) return '';

  // Check if it's a Cloudinary URL
  if (url.includes('cloudinary.com') && url.includes('/upload/')) {
    const parts = url.split('/upload/');
    const transforms = [];

    if (width) transforms.push(`w_${width}`);
    if (height) transforms.push(`h_${height}`);
    if (width || height) transforms.push(`c_${crop}`);
    transforms.push(`q_${quality}`);
    transforms.push('f_auto');

    const transformString = transforms.join(',');
    return `${parts[0]}/upload/${transformString}/${parts[1]}`;
  }

  // If Unsplash, use Unsplash dynamic params
  if (url.includes('unsplash.com')) {
    const urlObj = new URL(url);
    if (width) urlObj.searchParams.set('w', width);
    if (height) urlObj.searchParams.set('h', height);
    urlObj.searchParams.set('auto', 'format');
    urlObj.searchParams.set('q', '80');
    return urlObj.toString();
  }

  return url;
};

const CloudinaryImage = ({
  src,
  alt = 'Architecture photograph',
  className = '',
  width = null,
  height = null,
  priority = false,
  aspectRatio = null,
  onClick = null,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const fallbackUrl =
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';

  const optimizedSrc = getOptimizedImageUrl(src || fallbackUrl, { width, height });

  return (
    <div
      className={`relative overflow-hidden bg-bg-alt ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
      onClick={onClick}
    >
      <img
        src={hasError ? fallbackUrl : optimizedSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-neutral-200/50 animate-pulse" />
      )}
    </div>
  );
};

export default CloudinaryImage;
