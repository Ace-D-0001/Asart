import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Loader from '../../components/common/Loader';
import ErrorState from '../../components/common/ErrorState';
import { awardsAPI } from '../../services/api';

const AwardsPage = () => {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAwards = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await awardsAPI.getAll();
      if (res.data?.success) {
        setAwards(res.data.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load awards.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAwards();
    document.title = 'Awards & Recognition — ASADULLAH';
  }, []);

  return (
    <div className="pt-28 sm:pt-36 pb-24 sm:pb-32 px-6 sm:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-4xl mb-16 sm:mb-20">
        <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle block mb-3">
          Recognition & Honors
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-fg font-normal tracking-tightest leading-tight">
          Awards & Citations
        </h1>
        <p className="text-base sm:text-lg text-fg-muted font-normal mt-4 leading-relaxed max-w-2xl">
          National and international architectural honors recognizing the studio's commitment to climate resilience, social purpose, and craftsmanship.
        </p>
      </div>

      {loading ? (
        <div className="py-24">
          <Loader size="lg" text="Loading Honors & Citations..." />
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={fetchAwards} />
      ) : (
        <div className="border-t border-border divide-y divide-border">
          {awards.map((item) => (
            <div
              key={item._id || item.awardName}
              className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline group"
            >
              {/* Year */}
              <div className="md:col-span-2">
                <span className="font-mono text-xl sm:text-2xl text-fg font-light tracking-wider">
                  {item.year}
                </span>
              </div>

              {/* Award Details */}
              <div className="md:col-span-7 space-y-2">
                <h3 className="font-display text-xl sm:text-2xl text-fg font-normal leading-snug">
                  {item.awardName}
                </h3>
                {item.project && (
                  <p className="text-sm font-medium text-fg-muted">
                    Project: <span className="text-fg">{item.project}</span>
                  </p>
                )}
                {item.description && (
                  <p className="text-xs sm:text-sm text-fg-muted font-normal leading-relaxed pt-1">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Organization & Link */}
              <div className="md:col-span-3 md:text-right space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-fg-subtle block">
                  {item.organization}
                </span>
                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-fg font-medium hover:opacity-70 transition-opacity"
                  >
                    <span>Citation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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

export default AwardsPage;
