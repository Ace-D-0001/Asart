import React from 'react';
import ProjectCard from './ProjectCard';
import EmptyState from '../common/EmptyState';

const ProjectGrid = ({ projects = [], onResetFilters = null }) => {
  if (!projects || projects.length === 0) {
    return (
      <EmptyState
        title="No architectural works found"
        description="Try adjusting your category selection, year filter, or search keywords."
        action={
          onResetFilters && (
            <button
              onClick={onResetFilters}
              className="px-4 py-2 bg-fg text-bg text-xs uppercase tracking-widest hover:bg-accent transition-colors"
            >
              Reset Filters
            </button>
          )
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
      {projects.map((project) => (
        <ProjectCard key={project._id || project.slug} project={project} />
      ))}
    </div>
  );
};

export default ProjectGrid;
