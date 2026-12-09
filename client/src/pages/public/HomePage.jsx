import React, { useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Memoized video component for the ASADULLAH Studio side (white-chalk blueprint on obsidian)
const StudioVideo = React.memo(() => {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster="/assets/studio-poster.jpg"
      src="/assets/asadullah-studio-loop.mp4"
      className="w-full h-full object-contain object-center mix-blend-screen opacity-65 md:opacity-55 md:group-hover:opacity-90 transition-all duration-700 ease-out transform scale-[1.42] sm:scale-[1.30] md:scale-[1.18] md:group-hover:scale-[1.22] translate-y-[-2%] pointer-events-none select-none"
    />
  );
});

StudioVideo.displayName = 'StudioVideo';

// Memoized video component to prevent re-render re-initializations and play continuously
const ConstructionVideo = React.memo(() => {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster="/assets/construction-poster.jpg"
      src="/assets/asadullah-construction-opt.mp4"
      className="w-full h-full object-contain object-bottom mix-blend-multiply opacity-75 md:opacity-60 md:group-hover:opacity-90 transition-all duration-700 ease-out transform md:group-hover:scale-[1.02] origin-bottom pointer-events-none select-none"
    />
  );
});

ConstructionVideo.displayName = 'ConstructionVideo';

const HomePage = () => {
  const navigate = useNavigate();

  const handlePanelKeyDown = (path) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      navigate(path);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-[100dvh] z-50 flex flex-col md:flex-row overflow-hidden font-condensed select-none bg-black">
      {/* ========================================================================= */}
      {/* LEFT HALF (Pure Solid Black #000000: ASADULLAH with Studio Loop)         */}
      {/* Routes to dedicated path /studio                                          */}
      {/* ========================================================================= */}
      <div
        onClick={() => navigate('/studio')}
        onKeyDown={handlePanelKeyDown('/studio')}
        className="flex-1 w-full md:w-1/2 h-1/2 md:h-full bg-[#030303] text-white flex flex-col justify-between p-5 sm:p-10 lg:p-16 xl:p-20 cursor-pointer relative group transition-colors duration-500 hover:bg-[#080808] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
        role="button"
        tabIndex={0}
        aria-label="Enter Asadullah Architectural Studio Profile"
      >
        {/* Architectural Studio Loop Background (Zoomed, Mobile-Friendly Silver-Line Blueprint) */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
          <StudioVideo />
          {/* Gentle top/bottom fade & soft center vignette so ASADULLAH stays crisp while the zoomed studio is clearly watchable */}
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#030303]/85 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#030303]/85 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_26%_at_50%_50%,rgba(3,3,3,0.68)_0%,rgba(3,3,3,0.22)_54%,transparent_100%)] pointer-events-none" />
        </div>

        {/* Subtle Architectural Drafting Markers */}
        <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-neutral-400 inline-block rounded-full animate-pulse" />
            <span>Studio Profile & Discourse</span>
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-neutral-500">
            [ REF: 23°46'N 90°23'E ]
          </span>
        </div>

        {/* Center Brand Monolith */}
        <div className="relative z-10 my-auto text-center transform transition-all duration-500 group-hover:scale-[1.02]">
          <span className="text-[10px] sm:text-xs uppercase font-mono tracking-[0.35em] sm:tracking-[0.4em] text-neutral-400 block mb-2 sm:mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
            Practice Manifesto / Research / Leadership
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold uppercase tracking-tight text-white leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            ASADULLAH
          </h1>
          <div className="mt-2.5 sm:mt-4 flex items-center justify-center gap-2 text-[11px] sm:text-xs uppercase font-mono tracking-[0.25em] sm:tracking-[0.3em] text-neutral-300 opacity-85 group-hover:opacity-100 transition-opacity">
            <span>Enter Studio</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-neutral-400 border-t border-white/15 pt-3 sm:pt-4">
          <span>Dhaka, Bangladesh</span>
          <span>Architecture Student & Spatial Design</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* RIGHT HALF (Pure White #FFFFFF: WORKS with Architectural Drafting Loop)   */}
      {/* Routes to dedicated path /works                                           */}
      {/* ========================================================================= */}
      <div
        onClick={() => navigate('/works')}
        onKeyDown={handlePanelKeyDown('/works')}
        className="flex-1 w-full md:w-1/2 h-1/2 md:h-full bg-white text-black flex flex-col justify-between p-5 sm:p-10 lg:p-16 xl:p-20 cursor-pointer relative group transition-colors duration-500 hover:bg-[#fafafa] border-t md:border-t-0 md:border-l border-neutral-300 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black/30"
        role="button"
        tabIndex={0}
        aria-label="Explore Works & Architectural Projects"
      >
        {/* Architectural Hand-Drawn Skyscraper Animation Canvas (Grounded & Uncropped on All Screens) */}
        <div className="absolute inset-x-0 top-3 bottom-11 sm:top-6 sm:bottom-16 md:top-6 md:bottom-12 lg:top-8 lg:bottom-14 z-0 pointer-events-none select-none overflow-hidden flex items-end justify-center">
          <ConstructionVideo />
          {/* Gentle top feather & soft center halo so WORKS stays crisp while the ground stays vivid */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/55 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_32%_at_50%_50%,rgba(255,255,255,0.82)_0%,rgba(255,255,255,0.36)_55%,transparent_100%)] pointer-events-none" />
        </div>

        {/* Subtle Architectural Drafting Markers */}
        <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-500 uppercase">
          <span>Architectural Monographs</span>
          <span className="hidden sm:inline font-mono text-[10px] text-neutral-500">
            [ VOL: 2005—2025 ]
          </span>
        </div>

        {/* Center Brand Monolith */}
        <div className="relative z-10 my-auto text-center transform transition-all duration-500 group-hover:scale-[1.02]">
          <span className="text-[10px] sm:text-xs uppercase font-mono tracking-[0.35em] sm:tracking-[0.4em] text-neutral-600 block mb-2 sm:mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
            Selected Built Works & Projects
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-normal uppercase tracking-tight text-black leading-none drop-shadow-sm">
            WORKS
          </h2>
          <div className="mt-2.5 sm:mt-4 flex items-center justify-center gap-2 text-[11px] sm:text-xs uppercase font-mono tracking-[0.25em] sm:tracking-[0.3em] text-neutral-800 opacity-75 group-hover:opacity-100 transition-opacity">
            <span>Explore Spatial Archive</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-300" />
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-neutral-500 border-t border-neutral-300/80 pt-2.5 sm:pt-4">
          <span>Spatial Scatter Archive</span>
          <span>Full Image Sliders</span>
        </div>
      </div>

      {/* Discreet Admin Portal Link */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:bottom-4 md:right-6 z-20">
        <Link
          to="/asadullah/login"
          className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-neutral-400 hover:text-black transition-colors"
        >
          CMS Login
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
