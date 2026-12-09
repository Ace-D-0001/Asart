import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const StudioIntro = ({ studio }) => {
  const introText =
    studio?.introduction ||
    'ASADULLAH is an architectural, spatial research, and environmental design practice based in Dhaka, Bangladesh. Founded on the conviction that architecture is an act of listening—to geology, monsoon cycles, artisan hands, and collective memory.';

  return (
    <section className="bg-bg-alt py-24 sm:py-32 border-y border-border">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <span className="text-xs font-mono uppercase tracking-super-wide text-fg-subtle">
            Practice & Stance
          </span>

          <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl text-fg font-normal leading-snug tracking-tight">
            “Architecture in the delta cannot be an imposition upon the earth. It is an ongoing dialogue with shifting silt, tropical rain, and collective memory.”
          </blockquote>

          <p className="text-base sm:text-lg text-fg-muted font-normal leading-relaxed max-w-2xl mx-auto">
            {introText}
          </p>

          <div className="pt-4">
            <Link
              to="/studio"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-medium text-fg hover:opacity-75 transition-opacity pb-1 border-b border-fg"
            >
              <span>Explore Studio Philosophy & Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioIntro;
