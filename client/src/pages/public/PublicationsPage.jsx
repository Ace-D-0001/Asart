import React, { useState, useEffect } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import CloudinaryImage from '../../components/common/CloudinaryImage';
import Loader from '../../components/common/Loader';
import ErrorState from '../../components/common/ErrorState';
import { publicationsAPI } from '../../services/api';

const PublicationsPage = () => {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPublications = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await publicationsAPI.getAll();
      if (res.data?.success) {
        setPublications(res.data.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load publications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPublications();
    document.title = 'Publications — ASADULLAH';
  }, []);

  return (
    <div className="pt-28 sm:pt-36 pb-24 sm:pb-32 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-4xl mb-16 sm:mb-20">
        <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle block mb-3">
          Bibliography & Monograph
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-fg font-normal tracking-tightest leading-tight">
          Publications
        </h1>
        <p className="text-base sm:text-lg text-fg-muted font-normal mt-4 leading-relaxed max-w-2xl">
          Monographs, scholarly anthologies, architectural journals, and exhibition catalogs documenting the studio’s practice and pedagogical work.
        </p>
      </div>

      {loading ? (
        <div className="py-24">
          <Loader size="lg" text="Loading Publications..." />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={fetchPublications} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
          {publications.map((pub) => (
            <div
              key={pub._id || pub.title}
              className="bg-bg-alt border border-border p-6 flex flex-col justify-between group hover:border-fg transition-colors"
            >
              <div className="space-y-4">
                {/* Book Cover */}
                {pub.coverImage?.url ? (
                  <div className="aspect-[3/4] overflow-hidden bg-white/50 border border-border/60 relative">
                    <CloudinaryImage
                      src={pub.coverImage.url}
                      alt={pub.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                  </div>
                ) : (
                  <div className="aspect-[3/4] bg-white border border-border flex items-center justify-center text-fg-subtle">
                    <BookOpen className="w-10 h-10 stroke-[1]" />
                  </div>
                )}

                <div className="space-y-1 pt-2">
                  <div className="flex items-center justify-between text-xs font-mono text-fg-subtle">
                    <span>{pub.year}</span>
                    {pub.publisher && <span>{pub.publisher}</span>}
                  </div>
                  <h3 className="font-display text-xl text-fg font-normal leading-snug group-hover:opacity-85 transition-opacity">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-fg-muted font-medium">
                    {pub.author}
                  </p>
                </div>

                {pub.description && (
                  <p className="text-xs text-fg-muted font-normal leading-relaxed pt-1">
                    {pub.description}
                  </p>
                )}
              </div>

              {/* Action Link */}
              <div className="pt-6 mt-4 border-t border-border flex items-center justify-between">
                {pub.externalUrl ? (
                  <a
                    href={pub.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-fg font-medium hover:opacity-75 transition-opacity"
                  >
                    <span>Publisher / Order</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-fg-subtle uppercase tracking-wider">
                    Studio Archive
                  </span>
                )}

                {pub.pdfUrl && (
                  <a
                    href={pub.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-fg-muted hover:text-fg underline uppercase"
                  >
                    PDF
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PublicationsPage;
