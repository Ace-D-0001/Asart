import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Grid, List } from 'lucide-react';
import { projectsAPI } from '../../services/api';
import Loader from '../../components/common/Loader';

// Asadullah's 6 authentic architectural portfolio works (ordered per Content sheet x.png)
const ARCHITECTURAL_WORKS = [
  {
    id: 'highway-inn',
    slug: 'highway-inn',
    title: 'Highway Inn',
    location: 'Dhaka–Chattogram Highway, Bangladesh',
    year: '2024',
    category: 'Commercial & Hospitality',
    scale: 'panoramic',
    plateNo: '01',
    img: '/assets/projects/01-highway-inn/render-01-aerial-cover.jpg',
    aspectRatio: 'aspect-[3/2]',
    colSpan: 'lg:col-span-4',
    offset: 'lg:mt-4',
  },
  {
    id: 'childrens-library',
    slug: 'childrens-library',
    title: "Children's Library",
    location: 'Korail Slum, Dhaka',
    year: '2024',
    category: 'Community & Educational',
    scale: 'panoramic',
    plateNo: '02',
    img: '/assets/projects/02-childrens-library/render-01-front-facade-cover.jpg',
    aspectRatio: 'aspect-[3/2]',
    colSpan: 'lg:col-span-4',
    offset: 'lg:mt-16',
  },
  {
    id: 'pavilion-of-bengal-culture',
    slug: 'pavilion-of-bengal-culture',
    title: 'Pavilion of Bengal Culture',
    location: 'Dhaka, Bangladesh',
    year: '2024',
    category: 'Cultural & Exhibition',
    scale: 'hero',
    plateNo: '03',
    img: '/assets/projects/03-pavilion-bengal-culture/render-01-aerial-cover.jpg',
    aspectRatio: 'aspect-[4/3]',
    colSpan: 'lg:col-span-4',
    offset: 'lg:-mt-6',
  },
  {
    id: 'bengal-architecture-heritage-museum',
    slug: 'bengal-architecture-heritage-museum',
    title: 'Bengal Architecture Heritage Museum',
    location: 'Dhaka, Bangladesh',
    year: '2025',
    category: 'Cultural & Museum',
    scale: 'panoramic',
    plateNo: '04',
    img: '/assets/projects/04-bengal-heritage-museum/render-01-aerial-cover.jpg',
    aspectRatio: 'aspect-[16/9]',
    colSpan: 'lg:col-span-4',
    offset: 'lg:mt-8',
  },
  {
    id: 'domestic-airport',
    slug: 'domestic-airport',
    title: 'Domestic Airport',
    location: 'Bangladesh',
    year: '2025',
    category: 'Aviation & Infrastructure',
    scale: 'panoramic',
    plateNo: '05',
    img: '/assets/projects/05-domestic-airport/render-01-terminal-aerial-cover.jpg',
    aspectRatio: 'aspect-[16/9]',
    colSpan: 'lg:col-span-4',
    offset: 'lg:mt-16',
  },
  {
    id: 'high-rise-tower',
    slug: 'high-rise-tower',
    title: 'High-Rise Tower',
    location: 'Dhaka, Bangladesh',
    year: '2025',
    category: 'Commercial Skyscraper',
    scale: 'vertical',
    plateNo: '06',
    img: '/assets/projects/06-high-rise-tower/render-01-dusk-tower-cover.jpg',
    aspectRatio: 'aspect-[3/5]',
    colSpan: 'lg:col-span-4',
    offset: 'lg:-mt-8',
  },
];

const WorksPage = () => {
  const navigate = useNavigate();
  const [works, setWorks] = useState(ARCHITECTURAL_WORKS);
  const [viewMode, setViewMode] = useState('scatter'); // 'scatter' | 'index'
  const [hoveredProject, setHoveredProject] = useState(null);

  useEffect(() => {
    document.title = 'Works & Spatial Monographs — ASADULLAH';
    window.scrollTo(0, 0);

    // Fetch dynamic works from database and merge
    const loadDynamicProjects = async () => {
      try {
        const res = await projectsAPI.getAll();
        if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
          const sorted = [...res.data.data].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
          const apiProjects = sorted.map((p, idx) => {
            const preset = ARCHITECTURAL_WORKS.find((d) => d.slug === p.slug);
            return {
              id: p._id || p.slug,
              slug: p.slug,
              title: p.title,
              location: p.location || 'Bangladesh',
              year: p.year ? String(p.year) : '2024',
              category: p.projectType || p.category || 'Architectural Design',
              scale: preset?.scale || (idx % 3 === 0 ? 'hero' : 'panoramic'),
              plateNo: String(idx + 1).padStart(2, '0'),
              img: p.coverImage?.url || p.images?.[0] || preset?.img,
              aspectRatio: preset?.aspectRatio || 'aspect-[16/9]',
              colSpan: 'lg:col-span-4',
              offset: preset?.offset || (idx % 2 === 0 ? 'lg:mt-8' : 'lg:-mt-6'),
            };
          });

          setWorks(apiProjects);
        }
      } catch (err) {
        console.warn('Using default architectural works catalog:', err);
      }
    };

    loadDynamicProjects();
  }, []);

  return (
    <div className="w-full min-h-screen bg-white text-black font-condensed tracking-normal selection:bg-black selection:text-white relative">
      {/* ========================================================================= */}
      {/* 1. TOP HEADER STRIP (Pure MTA Minimalist Brand Header)                     */}
      {/* ========================================================================= */}
      <header className="fixed top-0 left-0 w-full z-40 bg-white/95 backdrop-blur-md px-6 sm:px-12 lg:px-16 pt-8 pb-6 flex items-center justify-between">
        {/* Left: Brand Logo (Clicking returns to split landing screen /) */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-black hover:opacity-75 transition-opacity no-underline select-none"
            title="Return to Home / Split Screen"
          >
            ASADULLAH
          </Link>
        </div>

        {/* Right: Minimal View Mode Switcher & Home link */}
        <div className="flex items-center gap-4">
          {/* View Mode Toggle: Scatter vs Index */}
          <div className="flex items-center border border-neutral-200 p-0.5">
            <button
              onClick={() => setViewMode('scatter')}
              className={`p-1.5 transition-colors cursor-pointer ${
                viewMode === 'scatter' ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'
              }`}
              title="Spatial Scatter Gallery View"
              aria-label="Spatial Scatter View"
            >
              <Grid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('index')}
              className={`p-1.5 transition-colors cursor-pointer ${
                viewMode === 'index' ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'
              }`}
              title="Chronological Index View"
              aria-label="Index View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>

          <Link
            to="/"
            className="text-[11px] font-mono uppercase tracking-widest text-neutral-500 hover:text-black hidden sm:flex items-center gap-1.5 pl-2 border-l border-neutral-200"
            title="Return to Split Screen"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Home</span>
          </Link>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. SPATIAL GALLERY SCATTER VIEW (Editorial Asymmetry & Varied Scales)     */}
      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 2. SPATIAL GALLERY SCATTER VIEW (Pure Floating Architectural Plates)      */}
      {/* ========================================================================= */}
      {viewMode === 'scatter' && (
        <main className="w-full pt-32 sm:pt-40 lg:pt-44 pb-36 px-6 sm:px-12 lg:px-20 max-w-[1900px] mx-auto animate-fadeIn">
          {/* The Artistic Asymmetrical Spatial Scatter matching MTA original */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {works.map((item, idx) => (
              <div
                key={item.id || idx}
                className={`${item.colSpan || 'lg:col-span-4'} ${item.offset || ''} w-full transition-all duration-500`}
                onMouseEnter={() => setHoveredProject(item)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <Link
                  to={`/works/${item.slug}`}
                  className="group block no-underline text-black select-none"
                  title={item.title}
                >
                  <div className={`${item.aspectRatio || 'aspect-[4/3]'} overflow-hidden relative transition-all duration-500`}>
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover filter grayscale contrast-110 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.02] group-hover:opacity-90"
                    />
                  </div>
                  {/* Subtle project title on hover or fine print */}
                  <div className="pt-2 flex items-center justify-between text-xs transition-opacity duration-300">
                    <span className="font-bold uppercase tracking-wider text-black opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.title}
                    </span>
                    <span className="text-neutral-400 font-mono text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.year}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ========================================================================= */}
      {/* 3. CHRONOLOGICAL ARCHIVE INDEX VIEW (Swiss Typographic Catalog)            */}
      {/* ========================================================================= */}
      {viewMode === 'index' && (
        <main className="w-full pt-32 sm:pt-40 lg:pt-44 pb-36 px-6 sm:px-12 lg:px-24 max-w-[1600px] mx-auto animate-fadeIn">
          <div className="border border-neutral-200 overflow-hidden bg-white shadow-sm">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-neutral-50 border-b border-neutral-200 uppercase font-mono text-neutral-500 tracking-wider text-[11px]">
                <tr>
                  <th className="py-4 px-6 w-20">Plate</th>
                  <th className="py-4 px-6 w-24">Year</th>
                  <th className="py-4 px-6">Project Title</th>
                  <th className="py-4 px-6">Location</th>
                  <th className="py-4 px-6">Typology</th>
                  <th className="py-4 px-6 text-right w-28">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 font-light">
                {works.map((item, idx) => (
                  <tr
                    key={item.id || idx}
                    onClick={() => navigate(`/works/${item.slug}`)}
                    className="hover:bg-neutral-50 transition-colors cursor-pointer group"
                  >
                    <td className="py-4 px-6 font-mono text-neutral-400">
                      [ {item.plateNo || String(idx + 1).padStart(2, '0')} ]
                    </td>
                    <td className="py-4 px-6 font-mono text-neutral-900 font-medium">
                      {item.year}
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-bold text-sm uppercase tracking-wide text-neutral-900 group-hover:text-black">
                        {item.title}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-neutral-600">
                      {item.location}
                    </td>
                    <td className="py-4 px-6 text-neutral-500 font-mono text-[11px]">
                      {item.category}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="inline-flex items-center gap-1 text-[11px] uppercase font-mono tracking-widest text-neutral-400 group-hover:text-black">
                        <span>View</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      )}

      {/* ========================================================================= */}
      {/* 4. FLOATING ARCHITECTURAL FOOTER HUD                                      */}
      {/* ========================================================================= */}
      <footer className="fixed bottom-0 left-0 w-full z-30 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-6 sm:px-12 py-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
        <div>
          {hoveredProject ? (
            <span className="text-black font-bold animate-fadeIn">
              {hoveredProject.title} • {hoveredProject.year} • {hoveredProject.location}
            </span>
          ) : (
            <span>ASADULLAH • ARCHITECTURAL MONOGRAPHS • DHAKA</span>
          )}
        </div>
        <div className="hidden sm:block text-neutral-400">
          {works.length} Works
        </div>
      </footer>
    </div>
  );
};

export default WorksPage;
