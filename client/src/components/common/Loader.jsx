import React from 'react';

const Loader = ({ size = 'md', text = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-2',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div
        className={`${sizeClasses[size]} border-fg/20 border-t-fg animate-spin rounded-full`}
      />
      {text && (
        <p className="text-xs uppercase tracking-widest text-fg-subtle font-mono">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loader;
