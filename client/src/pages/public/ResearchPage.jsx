import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import CloudinaryImage from '../../components/common/CloudinaryImage';
import Loader from '../../components/common/Loader';
import ErrorState from '../../components/common/ErrorState';
import { researchAPI } from '../../services/api';

const ResearchPage = () => {
  const [researchList, setResearchList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchResearch = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await researchAPI.getAll();
      if (res.data?.success) {
        setResearchList(res.data.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load research articles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResearch();
    document.title = 'Research — ASADULLAH';
  }, []);

  return (
    <div className="pt-28 sm:pt-36 pb-24 sm:pb-32 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-4xl mb-16 sm:mb-20">
        <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle block mb-3">
          Fieldwork & Inquiry
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-fg font-normal tracking-tightest leading-tight">
          Spatial Research
        </h1>
        <p className="text-base sm:text-lg text-fg-muted font-normal mt-4 leading-relaxed max-w-2xl">
          Field investigations, climate-responsive prototypes, and material studies examining vernacular resilience across the Bengal Delta.
        </p>
      </div>

      {loading ? (
        <div className="py-24">
          <Loader size="lg" text="Loading Research Catalog..." />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={fetchResearch} />
      ) : (
        <div className="divide-y divide-border">
          {researchList.map((item) => (
            <article
              key={item._id || item.slug}
              className="py-12 sm:py-16 first:pt-0 last:pb-0 group"
            >
              <Link
                to={`/research/${item.slug}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Cover image */}
                <div className="lg:col-span-5 aspect-[16/10] overflow-hidden bg-bg-alt relative">
                  <CloudinaryImage
                    src={item.coverImage?.url}
                    alt={item.title}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Content */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-3 text-xs font-mono text-fg-subtle uppercase tracking-wider">
                    <span>{item.year}</span>
                    <span>·</span>
                    <span>{item.category}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl text-fg font-normal group-hover:opacity-75 transition-opacity leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-sm text-fg-muted font-normal leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs text-fg-subtle">
                      Author: {item.author || 'Asadullah'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-fg font-medium group-hover:translate-x-1 transition-transform">
                      <span>Read Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResearchPage;
