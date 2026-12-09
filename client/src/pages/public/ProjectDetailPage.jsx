import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectsAPI } from '../../services/api';
import Loader from '../../components/common/Loader';

// Authentic Asadullah architectural portfolio fallback data with multiple cropped renders & drawings per project
const FALLBACK_PROJECTS = {
  'highway-inn': {
    title: 'Highway Inn',
    slug: 'highway-inn',
    location: 'Dhaka–Chattogram Highway, Bangladesh',
    competitionStage: 'Design Studio Project (2024)',
    architects: 'Asadullah',
    client: 'Academic Design Studio — Daffodil International University',
    year: 2024,
    description: `
      <p>Highway Inn is designed as a highway service station that offers more than a place to stop; it creates a moment of pause, transition, and reflection through its relationship with water.</p>
      <p class="mt-4">The restaurant is designed as a two-storey structure over a water body, with the ground floor accommodating a mosque, shop, and WC, while the restaurant occupies the first floor. The mosque faces the water, creating a calm and contemplative environment.</p>
      <p class="mt-4">A circulating ramp over the water provides access to the restaurant, turning movement into part of the architectural experience. As visitors move upward, they gradually transition from the busy highway environment to a quieter dining space. The project explores the contrast between movement and stillness, using water, circulation, and elevated spaces to create a memorable pause along the highway.</p>
    `,
    images: [
      '/assets/projects/01-highway-inn/render-01-aerial-cover.jpg',
      '/assets/projects/01-highway-inn/render-02-terrace-water.jpg',
      '/assets/projects/01-highway-inn/render-03-canopy-ramp.jpg',
      '/assets/projects/01-highway-inn/drawing-03-ground-floor-plan.jpg',
      '/assets/projects/01-highway-inn/drawing-02-first-floor-plan.jpg',
      '/assets/projects/01-highway-inn/drawing-04-section-aa.jpg',
      '/assets/projects/01-highway-inn/drawing-05-section-bb.jpg',
      '/assets/projects/01-highway-inn/drawing-01-site-analysis.jpg',
    ],
  },
  'childrens-library': {
    title: "Children's Library",
    slug: 'childrens-library',
    location: 'Korail Slum, Dhaka, Bangladesh',
    competitionStage: 'Design Studio Project (2024)',
    architects: 'Asadullah',
    client: 'Children of Korail Community — Academic Studio (DIU)',
    year: 2024,
    description: `
      <p>The Children's Library is designed for the children of Korail Slum, aiming to create an engaging environment that motivates them to continue their education beyond primary school.</p>
      <p class="mt-4">Inspired by the playful form of a fidget toy, the design transforms learning into an interactive experience. Three different functions are arranged within three circular masses on the ground floor, which come together to form a unified fidget-toy-inspired form on the first floor.</p>
      <p class="mt-4">Circulation is integrated into the design through a circular staircase and a circular ramp wrapping around one of the masses, making the journey through the library part of the learning experience. The project envisions the library as a playful and inspiring space that encourages curiosity, learning, and continued education.</p>
    `,
    images: [
      '/assets/projects/02-childrens-library/render-01-front-facade-cover.jpg',
      '/assets/projects/02-childrens-library/render-02-exterior-spiral-ramp.jpg',
      '/assets/projects/02-childrens-library/render-03-brick-jali-stair.jpg',
      '/assets/projects/02-childrens-library/render-04-courtyard-tree.jpg',
      '/assets/projects/02-childrens-library/drawing-01-master-plan.jpg',
      '/assets/projects/02-childrens-library/drawing-02-first-floor-plan.jpg',
      '/assets/projects/02-childrens-library/drawing-03-north-elevation.jpg',
      '/assets/projects/02-childrens-library/drawing-04-section-aa.jpg',
    ],
  },
  'pavilion-of-bengal-culture': {
    title: 'Pavilion of Bengal Culture',
    slug: 'pavilion-of-bengal-culture',
    location: 'Dhaka, Bangladesh',
    competitionStage: 'Design Studio Project (2024)',
    architects: 'Asadullah',
    client: 'Cultural Exhibition Commission — Academic Studio (DIU)',
    year: 2024,
    description: `
      <p>The Bengal Culture Pavilion is designed as an exhibition space celebrating three distinctive forms of Bengali folk art: Rickshaw Art, Pattachitra, and Alpona. Each theme is housed within a circular exhibition mass, with a different display method responding to the character of each artwork.</p>
      <p class="mt-4">The circular masses are wrapped with louvers, creating a layered facade while controlling light and maintaining visual connection with the surroundings. A grand entrance with a waffle structure establishes the main arrival and acts as a transition into the exhibition spaces.</p>
      <p class="mt-4">The roof becomes an important architectural element, bringing the individual circular volumes together while creating a strong visual identity for the pavilion. The project explores how traditional Bengali art can be expressed through contemporary architectural form, light, structure, and exhibition design.</p>
    `,
    images: [
      '/assets/projects/03-pavilion-bengal-culture/render-01-aerial-cover.jpg',
      '/assets/projects/03-pavilion-bengal-culture/render-02-front-view.jpg',
      '/assets/projects/03-pavilion-bengal-culture/render-03-louver-detail.jpg',
      '/assets/projects/03-pavilion-bengal-culture/drawing-01-ground-floor-plan.jpg',
      '/assets/projects/03-pavilion-bengal-culture/drawing-02-section-aa.jpg',
    ],
  },
  'bengal-architecture-heritage-museum': {
    title: 'Bengal Architecture Heritage Museum',
    slug: 'bengal-architecture-heritage-museum',
    location: 'Dhaka, Bangladesh',
    competitionStage: 'Design Studio Project (2025)',
    architects: 'Asadullah',
    client: 'Bengal Heritage Trust — Academic Studio (DIU)',
    year: 2025,
    description: `
      <p>The Bengal Architecture Heritage Museum is designed as a contemporary space for exploring and experiencing the architectural heritage of Bengal. The building is organized around a central circular core, with the exhibition spaces unfolding around it in a continuous, ramp-like circulation.</p>
      <p class="mt-4">The circulation creates a gradual journey through the museum, allowing visitors to move seamlessly between different exhibition spaces while experiencing the building as a continuous architectural sequence. At the center, a domed seminar hall acts as the focal point and gathering space of the museum.</p>
      <p class="mt-4">The project explores the idea of movement, continuity, and cultural connection, translating the layered character of Bengal's architectural heritage into a contemporary spatial form. Its massing evolves in four stages: (1) Form Inspiration — The Oyster's protective organic footprint; (2) Light Extraction — Carving strategic daylight channels into the shell; (3) The Pearl — Activating the central core with a glazed geodesic dome; and (4) Radial Growth — Rising spirally in height to express unfolding layers.</p>
    `,
    images: [
      '/assets/projects/04-bengal-heritage-museum/render-01-aerial-cover.jpg',
      '/assets/projects/04-bengal-heritage-museum/render-02-exterior-approach.jpg',
      '/assets/projects/04-bengal-heritage-museum/render-03-dome-seminar-interior.jpg',
      '/assets/projects/04-bengal-heritage-museum/drawing-02-form-evolution.jpg',
      '/assets/projects/04-bengal-heritage-museum/drawing-03-floor-plan-10ft.jpg',
      '/assets/projects/04-bengal-heritage-museum/drawing-04-floor-plan-23ft.jpg',
      '/assets/projects/04-bengal-heritage-museum/drawing-05-section-aa.jpg',
      '/assets/projects/04-bengal-heritage-museum/drawing-01-site-analysis.jpg',
    ],
  },
  'domestic-airport': {
    title: 'Domestic Airport',
    slug: 'domestic-airport',
    location: 'Bangladesh',
    competitionStage: 'Design Studio Project (2025)',
    architects: 'Asadullah',
    client: 'Civil Aviation Authority — Academic Studio (DIU)',
    year: 2025,
    description: `
      <p>The Domestic Airport Terminal reimagines regional air travel through an expressive folded-plate canopy roof inspired by aerodynamic wing geometry and structural origami truss studies. Spanning across a clear glass concourse, the faceted roof unifies landside arrival plazas and airside boarding gates under one rhythmic silhouette.</p>
      <p class="mt-4">The ground floor plan is organized for intuitive passenger flow across 20 clearly zoned programmatic areas: separating Departure Entry, Security Screening, Check-In Counters, VIP Lounge, Cafes, and Departure Gates from Arrival Gates, Baggage Claim, Prayer Room, Airline Offices, and technical service cores (Baggage Handling, Generator, and Electrical rooms).</p>
    `,
    images: [
      '/assets/projects/05-domestic-airport/render-01-terminal-aerial-cover.jpg',
      '/assets/projects/05-domestic-airport/render-03-landscape-perspective.jpg',
      '/assets/projects/05-domestic-airport/render-02-dropoff-canopy.jpg',
      '/assets/projects/05-domestic-airport/drawing-06-rendered-floor-plan.jpg',
      '/assets/projects/05-domestic-airport/drawing-03-technical-floor-plan.jpg',
      '/assets/projects/05-domestic-airport/drawing-02-master-plan.jpg',
      '/assets/projects/05-domestic-airport/drawing-04-section-aa.jpg',
      '/assets/projects/05-domestic-airport/drawing-05-elevation-and-canopy.jpg',
      '/assets/projects/05-domestic-airport/drawing-01-site-and-concept-models.jpg',
    ],
  },
  'high-rise-tower': {
    title: 'High-Rise Tower',
    slug: 'high-rise-tower',
    location: 'Dhaka, Bangladesh',
    competitionStage: 'Design Studio Project (2025)',
    architects: 'Asadullah',
    client: 'Urban High-Rise Studio — Daffodil International University',
    year: 2025,
    description: `
      <p>The High-Rise Tower draws its inspiration from the Spiral Cactus (<em>Cereus forbesii</em> 'Spiralis'), a plant recognized for its distinctive helical growth and naturally sculptural form. Unlike a conventional vertical tower, the cactus develops through a gradual twisting movement around its central axis, creating a unique balance between vertical growth, movement, stability, and adaptation. This natural characteristic became the primary inspiration for developing the architectural form.</p>
      <p class="mt-4">The tower translates this organic growth pattern into a gradually rotating vertical form, where the building twists around a strong central core as it rises. The rotation creates a dynamic silhouette that changes from different viewpoints, giving the tower a sense of continuous movement while maintaining a stable and coherent structural organization.</p>
      <p class="mt-4">A wrapping diagrid skin forms the external expression of the tower, inspired by the protective and structural character of the cactus. Through its twisting form, mega core, perimeter columns, and protective steel diagrid truss, the tower expresses growth, resilience, movement, and adaptation within a vertical urban environment.</p>
    `,
    images: [
      '/assets/projects/06-high-rise-tower/render-01-dusk-tower-cover.jpg',
      '/assets/projects/06-high-rise-tower/render-03-tower-spire-closeup.jpg',
      '/assets/projects/06-high-rise-tower/render-02-stylized-facade-elevation.jpg',
      '/assets/projects/06-high-rise-tower/drawing-01-site-and-cactus-inspiration.jpg',
      '/assets/projects/06-high-rise-tower/drawing-02-typical-floor-plans.jpg',
      '/assets/projects/06-high-rise-tower/drawing-03-structural-diagrid-system.jpg',
      '/assets/projects/06-high-rise-tower/drawing-04-section-aa.jpg',
    ],
  },
};

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Clean slug: remove trailing slashes
  const cleanSlug = (slug || '').replace(/^\/+|\/+$/g, '');

  useEffect(() => {
    const fetchProjectData = async () => {
      setLoading(true);
      try {
        const res = await projectsAPI.getBySlug(cleanSlug);
        if (res.data?.success && res.data.data) {
          const apiProj = res.data.data;
          const imageList = [
            apiProj.coverImage?.url,
            ...(apiProj.gallery || []).map((g) => g.url),
          ].filter(Boolean);

          setProject({
            title: apiProj.title,
            slug: apiProj.slug,
            location: apiProj.location || 'Bangladesh',
            competitionStage: apiProj.competitionStage || String(apiProj.year || '2024'),
            architects: apiProj.architects || 'Asadullah',
            client: apiProj.client || 'Commission',
            year: apiProj.year,
            description: apiProj.description,
            images: imageList.length > 0 ? imageList : [
              'https://media.marinatabassumarchitects.com/images/_RC_3167.max-1800x1200.format-webp.webp',
            ],
          });
        } else if (FALLBACK_PROJECTS[cleanSlug]) {
          setProject(FALLBACK_PROJECTS[cleanSlug]);
        } else {
          // Dynamic fallback based on title slug
          const formattedTitle = cleanSlug
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');

          setProject({
            title: formattedTitle || 'Architectural Project',
            slug: cleanSlug,
            location: 'Dhaka, Bangladesh',
            competitionStage: '2020 – 2024',
            architects: 'Asadullah',
            client: 'Civic Commission',
            year: 2024,
            description: '<p>A place-responsive architectural intervention exploring climate resilience, tectonic craftsmanship, and communal refuge in the Bengal Delta.</p>',
            images: [
              'https://media.marinatabassumarchitects.com/images/_RC_3167.max-1800x1200.format-webp.webp',
              'https://media.marinatabassumarchitects.com/images/KHUDI_BARI.max-1800x1200.format-webp.webp',
            ],
          });
        }
      } catch (err) {
        if (FALLBACK_PROJECTS[cleanSlug]) {
          setProject(FALLBACK_PROJECTS[cleanSlug]);
        } else {
          const formattedTitle = cleanSlug
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');

          setProject({
            title: formattedTitle || 'Architectural Project',
            slug: cleanSlug,
            location: 'Dhaka, Bangladesh',
            competitionStage: '2020 – 2024',
            architects: 'Asadullah',
            client: 'Civic Commission',
            year: 2024,
            description: '<p>A place-responsive architectural intervention exploring climate resilience, tectonic craftsmanship, and communal refuge in the Bengal Delta.</p>',
            images: [
              'https://media.marinatabassumarchitects.com/images/_RC_3167.max-1800x1200.format-webp.webp',
            ],
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProjectData();
    window.scrollTo(0, 0);
  }, [cleanSlug]);

  useEffect(() => {
    if (project?.title) {
      document.title = `${project.title} — ASADULLAH`;
    }
  }, [project]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!project?.images || project.images.length === 0) return;
      if (e.key === 'ArrowLeft') {
        setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : project.images.length - 1));
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentImageIndex((prev) => (prev < project.images.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'Escape') {
        navigate('/works');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, navigate]);

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (!project?.images) return;
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : project.images.length - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (!project?.images) return;
    setCurrentImageIndex((prev) => (prev < project.images.length - 1 ? prev + 1 : 0));
  };

  const scrollToDetails = () => {
    const el = document.getElementById('project-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading || !project) {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center font-condensed">
        <Loader size="lg" text="Loading Project Presentation..." />
      </div>
    );
  }

  const images = project.images && project.images.length > 0 ? project.images : [];
  const currentImage = images[currentImageIndex] || images[0];

  return (
    <div className="w-full bg-white text-black font-condensed tracking-normal selection:bg-black selection:text-white relative">
      {/* ========================================================================= */}
      {/* 1. FIXED TOP-RIGHT CLOSE BUTTON (Exact MTA SVG Match)                      */}
      {/* ========================================================================= */}
      <div
        onClick={() => navigate('/works')}
        className="fixed top-5 right-5 sm:top-7 sm:right-7 z-50 text-black hover:opacity-60 transition-all duration-300 cursor-pointer p-2"
        id="cross"
        role="button"
        tabIndex={0}
        aria-label="Return to Works Archive"
        title="Return to Works Archive"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 sm:h-12 sm:w-12 transition-transform duration-300 hover:rotate-90"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="0.6"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: FULLSCREEN IMAGE SLIDER (Exact Match to Screenshot 2)          */}
      {/* ========================================================================= */}
      <section className="h-screen w-full relative flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-hidden select-none bg-white">
        {/* Main Image Viewport with interactive click regions */}
        <div
          onClick={handleNext}
          className="flex-1 w-full flex items-center justify-center relative my-auto cursor-pointer"
          title="Click to advance slide"
        >
          {currentImage && (
            <img
              key={currentImageIndex}
              src={currentImage}
              alt={`${project.title} — Slide ${currentImageIndex + 1}`}
              className="max-h-[76vh] md:max-h-[82vh] w-auto max-w-full object-contain animate-fadeIn shadow-none"
            />
          )}

          {/* Left Arrow Navigation */}
          {images.length > 1 && (
            <button
              onClick={handlePrev}
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 sm:p-5 text-black hover:opacity-50 transition-opacity focus:outline-none cursor-pointer z-40"
              aria-label="Previous Slide"
              title="Previous Slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 sm:h-12 sm:w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="0.6"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Right Arrow Navigation */}
          {images.length > 1 && (
            <button
              onClick={handleNext}
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 sm:p-5 text-black hover:opacity-50 transition-opacity focus:outline-none cursor-pointer z-40"
              aria-label="Next Slide"
              title="Next Slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 sm:h-12 sm:w-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="0.6"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>

        {/* Bottom Bar: Title on Left, Down Arrow on Center */}
        <div className="w-full flex items-end justify-between px-2 sm:px-6 pb-2 relative">
          {/* Bottom Left: Title */}
          <div className="text-left">
            <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-wider text-black">
              {project.title}
            </h1>
          </div>

          {/* Bottom Center: Down Chevron Button (Exact MTA SVG) */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0">
            <button
              onClick={scrollToDetails}
              className="p-2 text-black hover:opacity-50 transition-all cursor-pointer group"
              aria-label="Scroll down to project details"
              title="Scroll down to specifications"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-9 w-9 sm:h-11 sm:w-11 transition-transform duration-300 group-hover:translate-y-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="0.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Empty right balance */}
          <div className="w-16" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: PROJECT METADATA & NARRATIVE (Exact Match to Screenshot 3)     */}
      {/* ========================================================================= */}
      <section
        id="project-details"
        className="min-h-screen w-full px-6 sm:px-16 lg:px-24 py-20 sm:py-28 flex flex-col justify-between border-t border-neutral-100 bg-white"
      >
        <div className="max-w-[1600px] mx-auto w-full">
          {/* Main Title Heading */}
          <div className="pb-10 sm:pb-16">
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-black">
              {project.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Metadata List (Borderless, authentic to MTA) */}
            <div className="lg:col-span-5 text-black text-xs sm:text-sm space-y-3 leading-relaxed">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
                <span className="sm:col-span-5 font-bold uppercase tracking-wider text-black">
                  Location:
                </span>
                <span className="sm:col-span-7 font-light text-neutral-800">
                  {project.location}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
                <span className="sm:col-span-5 font-bold uppercase tracking-wider text-black">
                  Architects Competition Stage:
                </span>
                <span className="sm:col-span-7 font-light text-neutral-800">
                  {project.competitionStage}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
                <span className="sm:col-span-5 font-bold uppercase tracking-wider text-black">
                  Architects Design and Implementation:
                </span>
                <span className="sm:col-span-7 font-light text-neutral-800">
                  {project.architects}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
                <span className="sm:col-span-5 font-bold uppercase tracking-wider text-black">
                  Client:
                </span>
                <span className="sm:col-span-7 font-light text-neutral-800">
                  {project.client}
                </span>
              </div>
            </div>

            {/* Right Column: Narrative Story Paragraphs */}
            <div
              className="lg:col-span-7 text-xs sm:text-sm leading-relaxed text-neutral-800 font-light text-justify space-y-4"
              dangerouslySetInnerHTML={{ __html: project.description }}
            />
          </div>
        </div>

        {/* Bottom Center: Chevron Up to scroll back to slider */}
        <div className="w-full flex justify-center pt-16 pb-6">
          <button
            onClick={scrollToTop}
            className="p-2 text-black hover:opacity-50 transition-all cursor-pointer group"
            aria-label="Scroll back up to slider"
            title="Return to Image Slider"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-9 w-9 sm:h-11 sm:w-11 transition-transform duration-300 group-hover:-translate-y-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="0.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetailPage;
