import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import CloudinaryImage from '../common/CloudinaryImage';

const ProjectCard = ({ project }) => {
  return (
    <article className="group">
      <Link to={`/works/${project.slug}`} className="block space-y-4">
        {/* Cover image container */}
        <div className="overflow-hidden bg-bg-alt relative aspect-[4/3] sm:aspect-[16/11]">
          <CloudinaryImage
            src={project.coverImage?.url}
            alt={project.title}
            className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 bg-fg/80 backdrop-blur-sm text-bg px-2.5 py-0.5 text-[10px] font-mono tracking-widest uppercase">
            {project.year}
          </div>
          {project.status && project.status !== 'Completed' && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-fg px-2.5 py-0.5 text-[9px] font-mono tracking-widest uppercase border border-border">
              {project.status}
            </div>
          )}
        </div>

        {/* Project Meta */}
        <div className="flex items-baseline justify-between pt-1">
          <div>
            <h3 className="font-display text-xl text-fg font-normal tracking-tight group-hover:opacity-75 transition-opacity">
              {project.title}
            </h3>
            <p className="text-xs text-fg-subtle mt-0.5 font-normal">
              {project.location} {project.category && `— ${project.category}`}
            </p>
          </div>
          <span className="text-fg-subtle group-hover:text-fg transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    </article>
  );
};

export default ProjectCard;
