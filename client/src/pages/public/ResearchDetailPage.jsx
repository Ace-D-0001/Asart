import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CloudinaryImage from '../../components/common/CloudinaryImage';
import RichTextRenderer from '../../components/common/RichTextRenderer';
import Loader from '../../components/common/Loader';
import ErrorState from '../../components/common/ErrorState';
import { researchAPI } from '../../services/api';

const ResearchDetailPage = () => {
  const { slug } = useParams();
  const [research, setResearch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await researchAPI.getBySlug(slug);
      if (res.data?.success) {
        setResearch(res.data.data);
      }
    } catch (err) {
      setError(err.message || 'Research study not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [slug]);

  useEffect(() => {
    if (research?.title) {
      document.title = `${research.title} — ASADULLAH`;
    }
  }, [research]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader size="lg" text="Loading Research Paper..." />
      </div>
    );
  }

  if (error || !research) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 px-4">
        <ErrorState message={error || 'Article not found'} onRetry={fetchDetail} />
      </div>
    );
  }

  return (
    <article className="pt-24 sm:pt-32 pb-24 sm:pb-32 px-6 sm:px-10 max-w-4xl mx-auto">
      {/* Back button */}
      <div className="mb-8">
        <Link
          to="/research"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-fg-subtle hover:text-fg transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Research</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4 mb-12 pb-8 border-b border-border">
        <div className="flex items-center gap-3 text-xs font-mono text-fg-subtle uppercase tracking-wider">
          <span>{research.year}</span>
          <span>·</span>
          <span>{research.category}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-fg font-normal tracking-tight leading-tight">
          {research.title}
        </h1>
        <p className="text-sm font-medium text-fg-muted">
          By {research.author || 'Asadullah & Studio Team'}
        </p>
      </div>

      {/* Cover image */}
      {research.coverImage?.url && (
        <div className="aspect-[16/10] overflow-hidden bg-bg-alt mb-12">
          <CloudinaryImage
            src={research.coverImage.url}
            alt={research.title}
            priority={true}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Excerpt callout */}
      {research.excerpt && (
        <div className="p-6 sm:p-8 bg-bg-alt border-l-2 border-fg mb-12">
          <p className="font-display text-lg sm:text-xl text-fg font-normal italic leading-relaxed">
            "{research.excerpt}"
          </p>
        </div>
      )}

      {/* Main Longform Body */}
      <div className="editorial-content mb-16">
        <RichTextRenderer htmlContent={research.content} />
      </div>

      {/* Gallery images if present */}
      {research.gallery && research.gallery.length > 0 && (
        <div className="space-y-8 pt-12 border-t border-border">
          <h3 className="font-display text-2xl text-fg font-normal">Field Documentation</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {research.gallery.map((img, i) => (
              <div key={i} className="space-y-2">
                <div className="aspect-[4/3] overflow-hidden bg-bg-alt">
                  <CloudinaryImage src={img.url} alt={img.caption || 'Fieldwork photo'} />
                </div>
                {img.caption && (
                  <p className="text-xs text-fg-subtle">{img.caption}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export default ResearchDetailPage;
