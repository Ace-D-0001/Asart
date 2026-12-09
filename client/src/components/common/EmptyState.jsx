import React from 'react';
import { FolderOpen } from 'lucide-react';

const EmptyState = ({
  title = 'No items found',
  description = 'There are no entries available to display at this time.',
  action = null,
}) => {
  return (
    <div className="py-20 px-4 text-center max-w-md mx-auto flex flex-col items-center">
      <div className="w-12 h-12 rounded-full bg-bg-alt flex items-center justify-center text-fg-subtle mb-4">
        <FolderOpen className="w-6 h-6 stroke-[1.5]" />
      </div>
      <h3 className="font-display text-lg text-fg font-normal mb-2">{title}</h3>
      <p className="text-sm text-fg-muted font-normal mb-6">{description}</p>
      {action}
    </div>
  );
};

export default EmptyState;
