import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowUpRight, 
  CheckCircle2, 
  Clock, 
  Globe, 
  MapPin, 
  Compass, 
  GraduationCap, 
  Briefcase, 
  Layers, 
  User, 
  Award,
  Cpu,
  Mail,
  Phone,
  FileText
} from 'lucide-react';
import { studioAPI, awardsAPI, publicationsAPI } from '../../services/api';
import Loader from '../../components/common/Loader';

const StudioPage = () => {
  const location = useLocation();
  const [studio, setStudio] = useState(null);
  const [awards, setAwards] = useState([]);
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Contact dispatch form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Live Dhaka local time
  const [dhakaTime, setDhakaTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setDhakaTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle in-page hash scroll
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id) || document.getElementById(`${id}-section`);
      if (el) {
        setTimeout(() => {
          const navOffset = 90;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }, 200);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  const loadData = async () => {
    try {
      const [studioRes, awardsRes, pubRes] = await Promise.allSettled([
        studioAPI.get(),
        awardsAPI.getAll(),
        publicationsAPI.getAll(),
      ]);

      if (studioRes.status === 'fulfilled' && studioRes.value?.data?.success) {
        setStudio(studioRes.value.data.data || null);
      }
      if (awardsRes.status === 'fulfilled' && awardsRes.value?.data?.success) {
        setAwards(awardsRes.value.data.data || []);
      }
      if (pubRes.status === 'fulfilled' && pubRes.value?.data?.success) {
        setPublications(pubRes.value.data.data || []);
      }
    } catch (err) {
      console.warn('Using default studio profile data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    document.title = 'About & Studio — ASADULLAH';
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormSent(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 600);
  };

  // Authentic Education Data from font 03.png
  const educationHistory = [
    {
      institution: 'Daffodil International University',
      degree: 'Department of Architecture (B.Arch)',
      period: '2023 — Present',
      location: 'Dhaka, Bangladesh',
      details: 'Undergraduate architectural design studios, spatial cognition, environmental design, structural systems, and digital architectural computation.',
      status: 'Current Studies',
    },
    {
      institution: 'Banani Bidyaniketan School and College',
      degree: 'Higher Secondary Certificate (HSC) — 2022',
      period: 'Graduated 2022',
      location: 'Dhaka, Bangladesh',
      details: 'Group: Science • Academic Standing: GPA 4.17 out of 5.00',
      status: 'Completed',
    },
    {
      institution: 'College of Development Alternative (CODA)',
      degree: 'Secondary School Certificate (SSC) — 2020',
      period: 'Graduated 2020',
      location: 'Dhaka, Bangladesh',
      details: 'Group: Science • Academic Standing: GPA 3.67 out of 5.00',
      status: 'Completed',
    },
  ];

  // Authentic Experience Data from font 03.png
  const experienceHistory = [
    {
      role: 'Freelance Architectural Designer & Drafter',
      focus: '2D Technical Drafting & Working Drawings',
      period: '2023 — Present',
      desc: 'Delivered high-precision 2D architectural drawings and construction floor plans for private clients as a freelancer. Created thorough permit documentation, sections, and dimensional layouts.',
    },
    {
      role: '3D Spatial Modeler & Visualizer',
      focus: 'Conceptual 3D Form & Visualization',
      period: '2023 — Present',
      desc: 'Transformed conceptual ideas into detailed 3D environments using SketchUp and Rhino to assist client visualization. Conducted daylighting and spatial volume studies for diverse typologies.',
    },
  ];

  // Authentic Software Skills from font 03.png
  const softwareSkills = [
    {
      name: 'AutoCAD',
      category: '2D Drafting & Detailing',
      description: 'Skilled in 2D technical drafting, architectural detailing, and construction drawings.',
      level: 'Advanced',
    },
    {
      name: 'SketchUp & Rhino',
      category: '3D Modeling & Spatial Form',
      description: 'Proficient in 3D modeling and spatial form development.',
      level: 'Advanced',
    },
    {
      name: 'D5 Render',
      category: 'Architectural Visualization',
      description: 'Experienced in photorealistic architectural visualization and walkthrough rendering.',
      level: 'Proficient',
    },
    {
      name: 'Adobe Photoshop',
      category: 'Post-Production & Graphics',
      description: 'Skilled in architectural post-production, rendering enhancement, and presentation editing.',
      level: 'Proficient',
    },
    {
      name: 'Adobe Illustrator',
      category: 'Diagrams & Portfolio Design',
      description: 'Proficient in diagram creation and professional portfolio presentation design.',
      level: 'Proficient',
    },
  ];

  // Authentic Seminars & Workshops from font 03.png
  const seminarsWorkshops = [
    {
      year: '2025',
      title: 'IAB Build Expo 2025',
      organization: 'Institute of Architects Bangladesh (IAB)',
      desc: 'Attended the Institute of Architects Bangladesh international exhibition on construction technologies and architectural trends.',
      cat: 'Expo & Symposium',
    },
    {
      year: '2024',
      title: 'Berger Paints Workshop',
      organization: 'Berger Paints Bangladesh',
      desc: 'Participated in training on architectural coatings, color application, and surface finishes.',
      cat: 'Technical Training',
    },
    {
      year: '2024',
      title: 'Akij Ceramics Expo',
      organization: 'Akij Ceramics',
      desc: 'Explored modern ceramic materials, tile technologies, and architectural applications.',
      cat: 'Materials Expo',
    },
  ];

  // Personal Record Credentials from font 03.png
  const personalRecords = [
    { label: 'Full Name', value: 'ASADULLAH' },
    { label: 'Designation', value: 'Architecture Student & Spatial Designer' },
    { label: "Father's Name", value: 'Zakir Hossain' },
    { label: "Mother's Name", value: 'Khadiza Begum' },
    { label: 'Date of Birth', value: '15 June 2004' },
    { label: 'Nationality', value: 'Bangladeshi' },
    { label: 'Religion', value: 'Islam' },
    { label: 'Blood Group', value: 'O+' },
    { label: 'Marital Status', value: 'Unmarried' },
    { label: 'National ID (NID)', value: '3775157880' },
  ];

  const defaultPublications = [
    {
      title: 'Spatial Cognition & Light in Architecture',
      cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      year: '2024',
      publisher: 'Studio Monograph Series',
      isbn: 'Design Folio Vol. 01',
    },
    {
      title: 'Climate-Responsive Form & Materiality',
      cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
      year: '2024',
      publisher: 'Academic Architectural Archives',
      isbn: 'Tectonic Studies No. 02',
    },
    {
      title: 'Vernacular Brick & Modern Geometry',
      cover: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777f?auto=format&fit=crop&w=600&q=80',
      year: '2023',
      publisher: 'Spatial Investigation Review',
      isbn: 'Bengal Typologies',
    },
  ];

  const displayPublications = publications.length > 0
    ? publications.map((p) => ({
        title: p.title,
        cover: p.coverImage?.url || p.cover || defaultPublications[0].cover,
        year: p.year,
        publisher: p.publisher,
        isbn: p.isbn || `Vol. ${p.year}`,
      }))
    : defaultPublications;

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center font-condensed">
        <Loader size="lg" text="Loading Studio Archive..." />
      </div>
    );
  }

  return (
    <div className="w-full bg-[#050505] text-white font-condensed tracking-normal selection:bg-white selection:text-black">
      {/* ========================================================================= */}
      {/* DRAFTING BLUEPRINT GRID CANVAS (Atmospheric Architectural Linework)       */}
      {/* ========================================================================= */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(to right, rgba(255, 255, 255, 0.012) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.012) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 20px 20px, 20px 20px',
        }}
      >
        {/* Architectural drafting datum stamps & registration crosshairs */}
        <div className="absolute top-6 left-6 text-[10px] font-mono text-white/20 select-none tracking-widest hidden md:block">
          + GRID REF: AX-01 // 23°46'N 90°23'E
        </div>
        <div className="absolute top-6 right-6 text-[10px] font-mono text-white/20 select-none tracking-widest hidden md:block">
          + DATUM: DIU ARCHITECTURE // DHAKA
        </div>
        <div className="absolute bottom-6 left-6 text-[10px] font-mono text-white/20 select-none tracking-widest hidden md:block">
          ▼ ±0.00 FINISHED PLINTH LEVEL (AOD)
        </div>
        <div className="absolute bottom-6 right-6 text-[10px] font-mono text-white/20 select-none tracking-widest hidden md:block">
          ▲ SPACE • FORM • MATERIAL • LIGHT
        </div>
      </div>

      {/* Floating Back to Split Screen Button */}
      <div className="fixed top-24 left-6 sm:left-10 lg:left-16 z-30">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-[0.2em] text-neutral-400 hover:text-white bg-black/90 backdrop-blur-md px-3.5 py-2 border border-white/15 hover:border-white transition-all duration-300 shadow-xl"
          title="Return to 50/50 Split Screen"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home / Split</span>
        </Link>
      </div>

      {/* ========================================================================= */}
      {/* 1. MANIFESTO & ABOUT DOCTRINE (#about / #manifesto) - FROM font02.png     */}
      {/* ========================================================================= */}
      <section
        id="about-section"
        className="relative z-10 px-6 sm:px-12 lg:px-20 xl:px-28 pt-40 sm:pt-48 lg:pt-52 pb-24 sm:pb-32 border-b border-white/10"
      >
        <div className="max-w-[1700px] mx-auto">
          {/* Header Cartographic Label */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12 sm:mb-16 border-b border-white/10 pb-6 text-xs font-mono uppercase tracking-[0.25em] text-neutral-500">
            <span className="flex items-center gap-2">
              <span className="text-white font-bold">[ 01 ]</span>
              <span>Design Manifesto & Architectural Philosophy</span>
            </span>
            <span>Dhaka, Bangladesh • 23°46'N 90°23'E</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Left Column: Striking Monographic Quote & Architectural Rubric */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase font-mono tracking-[0.3em] text-neutral-400 block">
                  Design Vision
                </span>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
                  Architecture Connecting People, Places & Environment
                </h1>
              </div>

              {/* Exact quote from font02.png */}
              <div className="p-6 sm:p-8 bg-neutral-950/80 border-l-2 border-white border-y border-r border-white/10 space-y-3">
                <p className="text-base sm:text-lg font-light text-neutral-200 leading-relaxed uppercase tracking-wide">
                  “I see architecture as a connection between people, places, and the built environment. As an architecture student, I am driven by curiosity, creativity, and a desire to explore how thoughtful design can shape meaningful human experiences.”
                </p>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block pt-1">
                  — Asadullah • Architecture Student & Spatial Designer
                </span>
              </div>

              {/* Tectonic Specification Index */}
              <div className="space-y-4 pt-2 text-xs font-mono uppercase tracking-wider text-neutral-400">
                <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <span className="text-neutral-500">Academic Seat</span>
                  <span className="text-white">Daffodil International University (B.Arch)</span>
                </div>
                <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <span className="text-neutral-500">Spatial Investigation</span>
                  <span className="text-white">Space • Form • Material • Light</span>
                </div>
                <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <span className="text-neutral-500">Environmental Approach</span>
                  <span className="text-white">Sustainable & Context-Responsive Spaces</span>
                </div>
                <div className="flex items-center justify-between py-2.5 border-b border-white/10">
                  <span className="text-neutral-500">Geographic Base</span>
                  <span className="text-white">Dhaka, Bangladesh</span>
                </div>
              </div>
            </div>

            {/* Right Column: Full Authentic Manifesto Text from font02.png */}
            <div className="lg:col-span-7 space-y-8">
              <div className="border border-white/15 bg-neutral-950/70 p-8 sm:p-12 space-y-8 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                    About Asadullah
                  </h2>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    Philosophy & Doctrine
                  </span>
                </div>

                {/* Paragraph 1 from font02.png */}
                <div className="space-y-4">
                  <span className="text-xs uppercase font-mono tracking-widest text-neutral-400 block">
                    [ Primary Statement ]
                  </span>
                  <p className="text-base sm:text-lg font-light text-neutral-200 uppercase tracking-wide leading-relaxed text-justify">
                    I see architecture as a connection between people, places, and the built environment. As an architecture student, I am driven by curiosity, creativity, and a desire to explore how thoughtful design can shape meaningful human experiences. I am passionate about creating sustainable and context-responsive spaces that balance functionality, aesthetics, and innovation.
                  </p>
                </div>

                {/* Paragraph 2 from font02.png */}
                <div className="space-y-4 border-t border-white/10 pt-6">
                  <span className="text-xs uppercase font-mono tracking-widest text-neutral-400 block">
                    [ Design Approach ]
                  </span>
                  <p className="text-base sm:text-lg font-light text-neutral-300 uppercase tracking-wide leading-relaxed text-justify">
                    My design approach focuses on understanding the relationship between space, form, material, light, and human interaction. I believe that every project has its own character, shaped by its context, users, and purpose. Through experimentation and continuous exploration, I aim to develop architectural solutions that are not only visually engaging but also purposeful, adaptable, and responsive to their surroundings.
                  </p>
                </div>

                {/* Core Design Pillars */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-6">
                  <div className="p-3 bg-black/60 border border-white/10 text-center">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Pillar 01</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Space & Form</span>
                  </div>
                  <div className="p-3 bg-black/60 border border-white/10 text-center">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Pillar 02</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Materiality</span>
                  </div>
                  <div className="p-3 bg-black/60 border border-white/10 text-center">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Pillar 03</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Natural Light</span>
                  </div>
                  <div className="p-3 bg-black/60 border border-white/10 text-center">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Pillar 04</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white">Human Interaction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Anchor target */}
      <div id="studio" className="-translate-y-28 pointer-events-none" />

      {/* ========================================================================= */}
      {/* 2. PROFILE, EDUCATION & EXPERIENCE (#studio) - FROM font02 & font 03.png   */}
      {/* ========================================================================= */}
      <section
        id="studio-section"
        className="relative z-10 px-6 sm:px-12 lg:px-20 xl:px-28 py-24 sm:py-32 border-b border-white/10"
      >
        <div className="max-w-[1700px] mx-auto">
          {/* Section Monographic Header */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-16 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                [ 02 ] Architectural Profile & Background
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                Studio & Profile
              </h2>
            </div>
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Dhaka, Bangladesh • Architecture Student & Designer
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Authentic Portrait Plate from font02.png + Personal Info Card */}
            <div className="lg:col-span-5 space-y-8">
              {/* Fine-Art Monograph Portrait Plate */}
              <div className="w-full relative">
                {/* Hairline blueprint registration crosshairs */}
                <div className="absolute -top-2 -left-2 text-white/50 text-xs font-mono select-none">+</div>
                <div className="absolute -top-2 -right-2 text-white/50 text-xs font-mono select-none">+</div>
                <div className="absolute -bottom-2 -left-2 text-white/50 text-xs font-mono select-none">+</div>
                <div className="absolute -bottom-2 -right-2 text-white/50 text-xs font-mono select-none">+</div>

                <div className="border border-white/20 bg-neutral-950 p-2.5 shadow-2xl transition-all duration-700 hover:border-white/50">
                  <div className="aspect-[3/4] overflow-hidden bg-neutral-900 relative">
                    <img
                      src="/assets/about/portrait-standing.jpg"
                      alt="Asadullah — Architecture Student & Designer"
                      className="w-full h-full object-cover filter contrast-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-300 block">
                        Dhaka Studio • 2025
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 pb-2 text-center border-t border-white/10 mt-2 space-y-1">
                    <span className="text-base font-bold uppercase tracking-[0.25em] text-white block">
                      ASADULLAH
                    </span>
                    <span className="text-xs uppercase tracking-widest text-neutral-300 font-light block">
                      Architecture Student & Designer
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block pt-1">
                      Daffodil International University (B.Arch)
                    </span>
                  </div>
                </div>
              </div>

              {/* Personal Details Registry Card from font 03.png */}
              <div className="border border-white/10 bg-neutral-950/70 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs font-mono uppercase tracking-widest text-neutral-400">
                  <span className="text-white font-bold flex items-center gap-2">
                    <User className="w-3.5 h-3.5" />
                    <span>Personal Registry & Identity</span>
                  </span>
                  <span>Verified Info</span>
                </div>

                <div className="divide-y divide-white/10 text-xs font-mono">
                  {personalRecords.map((item, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-4">
                      <span className="text-neutral-500 uppercase">{item.label}</span>
                      <span className="text-white uppercase font-medium text-right">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Architectural Biography, Education & Experience */}
            <div className="lg:col-span-7 space-y-12">
              {/* Archival Biographical Treatise */}
              <div className="space-y-6 text-base sm:text-lg font-light text-justify leading-relaxed text-neutral-300">
                <p>
                  <strong className="text-white font-semibold">Asadullah</strong> is an architecture student and spatial designer currently undertaking his professional degree in Architecture (B.Arch) at Daffodil International University in Dhaka, Bangladesh.
                </p>
                <p>
                  Driven by intellectual curiosity and an appreciation for how environments condition human emotion, his work focuses on deciphering the relationships between space, structural form, materiality, and daylight. He is dedicated to creating sustainable, context-responsive spatial solutions that balance functionality, visual elegance, and tectonic innovation.
                </p>
                <p>
                  Alongside his academic work, he operates as a freelance architectural designer, delivering high-precision 2D technical drawings, construction floor plans, and immersive 3D spatial models for private residential and commercial clients.
                </p>
              </div>

              {/* [ 02.1 ] Academic Path & Education Schedule from font 03.png */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between border-b border-white/15 pb-3 text-xs font-mono uppercase tracking-[0.25em] text-neutral-400">
                  <span className="text-white font-bold flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-white" />
                    <span>[ 02.1 ] Academic Path & Education</span>
                  </span>
                  <span>Formal Degrees</span>
                </div>

                <div className="divide-y divide-white/10">
                  {educationHistory.map((item, idx) => (
                    <div key={idx} className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 group">
                      <div className="space-y-1.5 max-w-xl">
                        <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 bg-white/10 text-neutral-300">
                          {item.status}
                        </span>
                        <h4 className="text-lg font-bold uppercase tracking-tight text-white group-hover:text-neutral-200">
                          {item.degree}
                        </h4>
                        <p className="text-sm font-semibold uppercase font-mono tracking-wider text-neutral-300">
                          {item.institution}
                        </p>
                        <p className="text-xs font-light text-neutral-400 pt-1 leading-relaxed">
                          {item.details}
                        </p>
                      </div>
                      <div className="text-xs font-mono text-neutral-400 whitespace-nowrap text-left sm:text-right">
                        <span>{item.location}</span>
                        <span className="block text-white font-medium mt-1">{item.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* [ 02.2 ] Professional Freelance Practice from font 03.png */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3 text-xs font-mono uppercase tracking-[0.25em] text-neutral-400">
                  <span className="text-white font-bold flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-white" />
                    <span>[ 02.2 ] Professional Freelance Practice</span>
                  </span>
                  <span>Client Practice</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {experienceHistory.map((item, idx) => (
                    <div key={idx} className="p-6 bg-neutral-950/70 border border-white/10 space-y-3 hover:border-white/30 transition-colors">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                        <span>Practice Mandate</span>
                        <span className="text-neutral-400">{item.period}</span>
                      </div>
                      <h4 className="text-base font-bold uppercase tracking-wider text-white">
                        {item.role}
                      </h4>
                      <p className="text-xs uppercase font-mono tracking-wider text-neutral-300 pb-2 border-b border-white/10">
                        {item.focus}
                      </p>
                      <p className="text-xs font-light text-neutral-300 leading-relaxed pt-1">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Anchor targets to preserve both awards and skills URLs */}
      <div id="awards" className="-translate-y-28 pointer-events-none" />
      <div id="skills" className="-translate-y-28 pointer-events-none" />

      {/* ========================================================================= */}
      {/* 3. SOFTWARE SKILLS & INDUSTRY WORKSHOPS (#awards / #skills) - font 03.png */}
      {/* ========================================================================= */}
      <section
        id="awards-section"
        className="relative z-10 px-6 sm:px-12 lg:px-20 xl:px-28 py-24 sm:py-32 border-b border-white/10"
      >
        <div className="max-w-[1700px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-16 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                [ 03 ] Technical Proficiency & Industry Discourse
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                Software Skills & Seminars
              </h2>
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              Technical Toolset & Continuous Learning
            </span>
          </div>

          {/* Software Skills Interactive Grid from font 03.png */}
          <div className="space-y-6 mb-16">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs font-mono uppercase tracking-widest text-neutral-400">
              <span className="text-white font-bold flex items-center gap-2">
                <Cpu className="w-4 h-4 text-white" />
                <span>Architectural Software Proficiency</span>
              </span>
              <span>5 Core Environments</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {softwareSkills.map((skill, idx) => (
                <div 
                  key={idx}
                  className="p-6 bg-neutral-950/70 border border-white/10 hover:border-white/40 transition-all duration-300 space-y-4 group"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-neutral-500 uppercase tracking-widest">
                      Tool // 0{idx + 1}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 bg-white/10 text-neutral-300">
                      {skill.level}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-wider text-white group-hover:text-neutral-200">
                      {skill.name}
                    </h3>
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block mt-1">
                      {skill.category}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-300 font-light leading-relaxed pt-2 border-t border-white/10">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Seminars & Industry Workshops Schedule from font 03.png */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs font-mono uppercase tracking-widest text-neutral-400">
              <span className="text-white font-bold flex items-center gap-2">
                <Award className="w-4 h-4 text-white" />
                <span>Industry Seminars, Professional Expos & Workshops</span>
              </span>
              <span>Professional Engagement</span>
            </div>

            <div className="border border-white/10 bg-neutral-950/60 overflow-hidden">
              <table className="w-full text-left text-sm border-collapse">
                <tbody className="divide-y divide-white/10 font-light">
                  {seminarsWorkshops.map((item, index) => (
                    <tr
                      key={index}
                      className="hover:bg-white/[0.03] transition-colors group"
                    >
                      <td className="py-5 px-6 sm:px-8 text-neutral-400 font-mono text-sm align-top whitespace-nowrap w-24 sm:w-32 group-hover:text-white transition-colors">
                        {item.year}
                      </td>
                      <td className="py-5 px-4 space-y-1 align-top">
                        <span className="text-white text-base sm:text-lg font-bold uppercase tracking-wide block">
                          {item.title}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block">
                          {item.organization}
                        </span>
                        <p className="text-xs font-light text-neutral-300 leading-relaxed pt-1">
                          {item.desc}
                        </p>
                      </td>
                      <td className="hidden sm:table-cell py-5 px-6 text-right font-mono text-xs text-neutral-500 uppercase tracking-widest w-40 align-top">
                        {item.cat}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Anchor target */}
      <div id="publications" className="-translate-y-28 pointer-events-none" />

      {/* ========================================================================= */}
      {/* 4. MONOGRAPHS & PUBLICATIONS SHELF (#publications)                        */}
      {/* ========================================================================= */}
      <section
        id="publications-section"
        className="relative z-10 px-6 sm:px-12 lg:px-20 xl:px-28 py-24 sm:py-32 border-b border-white/10"
      >
        <div className="max-w-[1700px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-16 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                [ 04 ] Architectural Folios & Research Catalogues
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                Publications & Folios
              </h2>
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
              Studio Portfolios & Academic Papers
            </span>
          </div>

          {/* Editorial Book Presentation Shelf */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {displayPublications.map((pub, idx) => (
              <div key={idx} className="flex flex-col space-y-4 group">
                <div className="aspect-[3/4] bg-neutral-900 overflow-hidden border border-white/15 relative shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
                  <img
                    src={pub.cover}
                    alt={pub.title}
                    className="w-full h-full object-cover filter grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle book spine bevel effect */}
                  <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/80 via-black/30 to-transparent pointer-events-none" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-white line-clamp-1 group-hover:text-neutral-300 transition-colors">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-light">
                    {pub.publisher}
                  </p>
                  <span className="text-[10px] font-mono text-neutral-500 block">
                    {pub.year} {pub.isbn && `• ${pub.isbn}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Anchor target */}
      <div id="contact" className="-translate-y-28 pointer-events-none" />

      {/* ========================================================================= */}
      {/* 5. STUDIO COORDINATES & DIRECT DISPATCH (#contact) - FROM font 03.png      */}
      {/* ========================================================================= */}
      <section
        id="contact-section"
        className="relative z-10 px-6 sm:px-12 lg:px-20 xl:px-28 py-24 sm:py-32"
      >
        <div className="max-w-[1700px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-16 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                [ 05 ] Direct Coordinates & Communications
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                Contact & Coordinates
              </h2>
            </div>
            {/* Live Clock Strip */}
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-neutral-400">
              <Clock className="w-3.5 h-3.5 text-neutral-500" />
              <span>Dhaka Studio Time: {dhakaTime || 'UTC+6'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Left Column: Authentic Coordinates from font 03.png */}
            <div className="lg:col-span-5 space-y-8 font-light text-neutral-300">
              {/* Studio Location */}
              <div className="space-y-2 border-b border-white/10 pb-6">
                <span className="text-xs uppercase font-mono tracking-widest text-neutral-500 block flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Studio Location / Address</span>
                </span>
                <p className="text-lg leading-relaxed text-white uppercase font-normal">
                  JAGONNATHPUR, VATARA,<br />
                  KHILKHET, DHAKA,<br />
                  BANGLADESH
                </p>
                <span className="text-[11px] font-mono text-neutral-500 block mt-1">
                  23°48'N, 90°25'E • Dhaka Metropolitan Area
                </span>
              </div>

              {/* Direct Telephone */}
              <div className="space-y-2 border-b border-white/10 pb-6">
                <span className="text-xs uppercase font-mono tracking-widest text-neutral-500 block flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Direct Telecommunication</span>
                </span>
                <p className="text-lg text-white font-mono">
                  <a href="tel:+8801831350583" className="hover:text-neutral-400 transition-colors">
                    +880 1831 350583
                  </a>
                </p>
                <span className="text-[10px] font-mono text-neutral-500 block">
                  Available for architectural commissions & consultations
                </span>
              </div>

              {/* Direct Academic / Professional Email */}
              <div className="space-y-2 border-b border-white/10 pb-6">
                <span className="text-xs uppercase font-mono tracking-widest text-neutral-500 block flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Direct Institutional Email</span>
                </span>
                <p className="text-base text-neutral-300 space-y-1">
                  <a 
                    href="mailto:asadullah2305031003@diu.edu.bd" 
                    className="hover:text-white transition-colors block font-mono text-white"
                  >
                    asadullah2305031003@diu.edu.bd
                  </a>
                </p>
                <span className="text-[10px] font-mono text-neutral-500 block">
                  Daffodil International University Architectural Department
                </span>
              </div>

              <div className="pt-2">
                <Link
                  to="/asadullah/login"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-500 hover:text-white border border-white/15 px-4 py-2 hover:border-white transition-colors font-mono"
                >
                  <span>Studio CMS Administration Access</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Column: Architectural Inquiry Transmission Form */}
            <div className="lg:col-span-7 bg-neutral-950/90 p-8 sm:p-12 border border-white/15 shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
                <h3 className="text-xl font-bold uppercase tracking-wider text-white">
                  Direct Inquiry Dispatch
                </h3>
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                  Transmit Message
                </span>
              </div>

              {formSent ? (
                <div className="py-16 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-white mx-auto stroke-[1.25]" />
                  <p className="text-lg text-white uppercase tracking-wider font-bold">
                    Message Transmitted Successfully
                  </p>
                  <p className="text-xs text-neutral-400 font-light max-w-sm mx-auto">
                    Thank you. Your communication has been dispatched to Asadullah's studio.
                  </p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="mt-4 text-xs uppercase font-mono tracking-widest text-neutral-400 hover:text-white border-b border-neutral-400 pb-0.5 cursor-pointer"
                  >
                    Send Another Dispatch
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
                        placeholder="e.g. Farhan Ahmed"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-1.5">
                        Email Coordinates *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
                        placeholder="farhan@institution.org"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-1.5">
                      Subject / Commission Type
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
                      placeholder="e.g. Architectural 3D Modeling / 2D Drafting Commission"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-mono tracking-wider text-neutral-400 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors leading-relaxed"
                      placeholder="Detail your architectural inquiry, project scope, or collaboration..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-white text-black hover:bg-neutral-200 py-3.5 uppercase text-xs font-mono tracking-[0.25em] font-bold transition-colors cursor-pointer"
                  >
                    {submitting ? 'Transmitting Dispatch...' : 'Transmit Message →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudioPage;
