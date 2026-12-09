import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSplitView, setIsSplitView] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  // Listen to split view state changes from HomePage
  useEffect(() => {
    const handleSplitChange = (e) => {
      setIsSplitView(e.detail?.isSplit || false);
    };

    window.addEventListener('split-view-state', handleSplitChange);
    return () => window.removeEventListener('split-view-state', handleSplitChange);
  }, []);

  // Smooth scroll handler for in-page anchors vs external page links
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (targetId === 'top') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const cleanTarget = targetId.replace('-section', '');

    if (location.pathname === '/studio') {
      const el = document.getElementById(targetId) || document.getElementById(cleanTarget);
      if (el) {
        const navOffset = 90;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
        history.pushState(null, '', `#${cleanTarget}`);
      }
    } else {
      navigate(`/studio#${cleanTarget}`);
    }
  };

  // As requested: Work removed from navigation
  const navItems = [
    { label: 'Studio', targetId: 'studio-section' },
    { label: 'Awards', targetId: 'awards-section' },
    { label: 'Publications', targetId: 'publications-section' },
    { label: 'Contact', targetId: 'contact-section' },
  ];

  // If on homepage, hide header so 50/50 split landing screen is pristine
  if (isHomePage) {
    return null;
  }

  return (
    <>
      <nav className="bg-black/95 backdrop-blur-sm fixed top-0 left-0 w-full z-40 px-6 sm:px-10 lg:px-16 transition-all duration-300 border-b border-white/5 animate-fadeIn">
        <div className="flex flex-wrap items-center justify-between pt-6 sm:pt-8 pb-5 max-w-[1700px] mx-auto">
          {/* Logo / Brand (Matching MTA Large Condensed Typography - clicking returns to split view) */}
          <div className="flex items-center">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, 'top')}
              className="group text-white no-underline hover:text-white font-condensed font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight transition-opacity hover:opacity-90 select-none cursor-pointer"
              id="asadullah-studio-logo"
              title="Return to Home View"
            >
              ASADULLAH
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center">
            <ul className="uppercase font-light tracking-[0.2em] text-xs sm:text-sm list-none flex items-center gap-6 lg:gap-10 p-0 m-0">
              {navItems.map((item) => (
                <li key={item.targetId}>
                  <a
                    href={`#${item.targetId}`}
                    onClick={(e) => handleNavClick(e, item.targetId)}
                    className="inline-block text-white hover:text-gray-400 no-underline transition-colors duration-200 py-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2 focus:outline-none hover:text-gray-300 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 stroke-[1.5]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[1.5]" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[80px] bg-black/98 z-30 flex flex-col px-8 py-10 md:hidden border-t border-white/10">
          <ul className="flex flex-col space-y-6 text-lg uppercase tracking-[0.2em] font-light list-none p-0 m-0">
            {navItems.map((item) => (
              <li key={item.targetId} className="border-b border-white/10 pb-4">
                <a
                  href={`#${item.targetId}`}
                  onClick={(e) => handleNavClick(e, item.targetId)}
                  className="text-white hover:text-gray-400 block transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <Link
                to="/asadullah/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
              >
                Admin CMS Login →
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Header;
