import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { settingsAPI } from '../../services/api';

const PublicLayout = () => {
  const [settings, setSettings] = useState(null);
  const [isSplitView, setIsSplitView] = useState(false);
  const location = useLocation();

  // Listen to split view state from HomePage
  useEffect(() => {
    const handleSplitChange = (e) => {
      setIsSplitView(e.detail?.isSplit ?? false);
    };

    window.addEventListener('split-view-state', handleSplitChange);
    return () => window.removeEventListener('split-view-state', handleSplitChange);
  }, []);

  useEffect(() => {
    // If there is no hash in URL and not on split view, scroll to top on route change
    if (!location.hash) {
      window.scrollTo(0, 0);
    } else {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          const navOffset = 90;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }, 200);
      }
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await settingsAPI.get();
        if (res.data?.success) {
          setSettings(res.data.data);
        }
      } catch (err) {
        console.warn('Could not load site settings:', err);
      }
    };
    fetchSettings();
  }, []);

  const isHomePage = location.pathname === '/';
  const isWorksRoute = location.pathname === '/works' || location.pathname.startsWith('/works/');
  const isDirectProjectRoute =
    location.pathname !== '/' &&
    !location.pathname.startsWith('/admin') &&
    !location.pathname.startsWith('/asadullah') &&
    !location.pathname.startsWith('/studio') &&
    !location.pathname.startsWith('/about') &&
    !location.pathname.startsWith('/awards') &&
    !location.pathname.startsWith('/publications') &&
    !location.pathname.startsWith('/contact') &&
    !location.pathname.startsWith('/research');

  const hideChrome = isHomePage || isWorksRoute || isDirectProjectRoute;
  const isWhiteTheme = isWorksRoute || isDirectProjectRoute;

  return (
    <div
      className={`flex flex-col min-h-screen font-condensed ${
        isWhiteTheme
          ? 'bg-white text-black selection:bg-black selection:text-white'
          : 'bg-black text-white selection:bg-white selection:text-black'
      }`}
    >
      {!hideChrome && <Header />}
      <main className="flex-1 w-full">
        <Outlet context={{ settings }} />
      </main>
      {!hideChrome && <Footer settings={settings} />}
    </div>
  );
};

export default PublicLayout;
