import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import CloudinaryImage from '../common/CloudinaryImage';

const ResearchPreview = ({ research = [], publications = [] }) => {
  return (
    <section className="py-24 sm:py-32 px-6 sm:px-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
        {/* Research Column */}
        <div className="lg:col-span-7 space-y-10">
          <div className="flex items-baseline justify-between pb-4 border-b border-border">
            <div>
              <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle block mb-1">
                Fieldwork & Ecology
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-fg font-normal tracking-tight">
                Spatial Research
              </h2>
            </div>
            <Link
              to="/research"
              className="text-xs uppercase tracking-widest text-fg-muted hover:text-fg transition-colors flex items-center gap-1"
            >
              <span>All Research</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-10">
            {research.slice(0, 2).map((item) => (
              <article key={item._id || item.slug} className="group">
                <Link to={`/research/${item.slug}`} className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 aspect-[4/3] overflow-hidden bg-bg-alt">
                    <CloudinaryImage
                      src={item.coverImage?.url}
                      alt={item.title}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-fg-subtle">
                      {item.year} · {item.category}
                    </span>
                    <h3 className="font-display text-xl text-fg font-normal group-hover:opacity-75 transition-opacity leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-fg-muted line-clamp-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* Publications Column */}
        <div className="lg:col-span-5 space-y-10">
          <div className="flex items-baseline justify-between pb-4 border-b border-border">
            <div>
              <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle block mb-1">
                Monographs & Books
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-fg font-normal tracking-tight">
                Publications
              </h2>
            </div>
            <Link
              to="/publications"
              className="text-xs uppercase tracking-widest text-fg-muted hover:text-fg transition-colors flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-6">
            {publications.slice(0, 3).map((pub) => (
              <div
                key={pub._id || pub.title}
                className="group p-5 bg-bg-alt border border-border/80 hover:border-fg transition-colors flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-fg-subtle">
                    {pub.year} {pub.publisher && `· ${pub.publisher}`}
                  </span>
                  <h4 className="font-display text-base text-fg font-normal leading-snug">
                    {pub.title}
                  </h4>
                  <p className="text-xs text-fg-muted">
                    {pub.author}
                  </p>
                </div>
                {pub.externalUrl && (
                  <a
                    href={pub.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 text-fg-subtle hover:text-fg transition-colors"
                    aria-label={`External link for ${pub.title}`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResearchPreview;
