import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import CloudinaryImage from '../common/CloudinaryImage';

const FeaturedWork = ({ projects = [] }) => {
  if (!projects || projects.length === 0) return null;

  return (
    <section id="featured-works" className="py-24 sm:py-32 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 pb-6 border-b border-border">
        <div>
          <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle block mb-2">
            Selected Portfolio
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-fg font-normal tracking-tight">
            Featured Works
          </h2>
        </div>
        <Link
          to="/works"
          className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-fg-muted hover:text-fg transition-colors mt-4 sm:mt-0"
        >
          <span>View All Projects ({projects.length})</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        {projects.map((project, index) => {
          // Asymmetric column spans for editorial pacing:
          // Item 0: 7 cols
          // Item 1: 5 cols
          // Item 2: 5 cols
          // Item 3: 7 cols
          const colSpan =
            index % 4 === 0
              ? 'md:col-span-7'
              : index % 4 === 1
              ? 'md:col-span-5'
              : index % 4 === 2
              ? 'md:col-span-5'
              : 'md:col-span-7';

          return (
            <div key={project._id || project.slug} className={`${colSpan} group`}>
              <Link to={`/works/${project.slug}`} className="block space-y-4">
                {/* Image Frame */}
                <div className="overflow-hidden bg-bg-alt relative aspect-[4/3] sm:aspect-[16/11]">
                  <CloudinaryImage
                    src={project.coverImage?.url}
                    alt={project.title}
                    className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-fg/80 backdrop-blur-sm text-bg px-2.5 py-1 text-[10px] font-mono tracking-widest uppercase">
                    {project.year}
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex items-baseline justify-between pt-1">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl text-fg font-normal tracking-tight group-hover:opacity-75 transition-opacity">
                      {project.title}
                    </h3>
                    <p className="text-xs text-fg-subtle mt-0.5 font-normal">
                      {project.location} {project.category && `— ${project.category}`}
                    </p>
                  </div>
                  <span className="text-xs text-fg-subtle group-hover:text-fg transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedWork;
