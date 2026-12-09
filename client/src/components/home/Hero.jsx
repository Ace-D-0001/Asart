import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import CloudinaryImage from '../common/CloudinaryImage';

const Hero = ({ settings, featuredProject }) => {
  const heroImage =
    settings?.heroImage?.url ||
    featuredProject?.coverImage?.url ||
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85';

  const caption =
    settings?.heroImage?.caption ||
    (featuredProject ? `${featuredProject.title}, ${featuredProject.location}` : 'Architecture of Silt and Shade');

  const scrollToContent = () => {
    const nextSection = document.getElementById('featured-works');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[640px] flex items-end justify-start overflow-hidden bg-accent text-white">
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full">
        <CloudinaryImage
          src={heroImage}
          alt="Asadullah Architecture Hero"
          priority={true}
          className="w-full h-full scale-105"
        />
        {/* Editorial Vignette Gradient: keeps typography perfectly readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-4"
        >
          <span className="inline-block text-xs uppercase tracking-super-wide text-white/80 font-mono">
            Dhaka · Bangladesh · Bengal Delta
          </span>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tightest leading-none text-white">
            ASADULLAH
          </h1>
          <p className="font-sans text-sm sm:text-base md:text-lg text-white/85 font-light tracking-wide max-w-xl leading-relaxed">
            Contemporary architecture, spatial research, and environmental design shaped by the tectonic poetics of silt, brick, and monsoon light.
          </p>

          <div className="pt-2">
            <span className="text-[11px] font-mono tracking-widest text-white/60 uppercase">
              {caption}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Down indicator */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 z-10 flex items-center gap-2 text-xs uppercase tracking-widest text-white/70 hover:text-white transition-colors"
        aria-label="Scroll to featured projects"
      >
        <span className="hidden sm:inline">Explore Works</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.button>
    </section>
  );
};

export default Hero;
