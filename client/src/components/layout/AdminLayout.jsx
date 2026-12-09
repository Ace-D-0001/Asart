import React, { useState } from 'react';
import { Outlet, Navigate, useLocation, Link } from 'react-router-dom';
import { Menu, ExternalLink } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { useAuth } from '../../context/AuthContext';
import Loader from '../common/Loader';

const AdminLayout = () => {
  const { isAuthenticated, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white font-condensed">
        <Loader size="lg" text="Verifying Studio Admin Session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/asadullah/login" state={{ from: location }} replace />;
  }

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col lg:flex-row text-white font-condensed selection:bg-white selection:text-black">
      {/* Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Container */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top bar for mobile & desktop header info */}
        <header className="bg-black/90 backdrop-blur-md border-b border-white/10 p-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-white hover:text-gray-300 transition-colors"
              aria-label="Open sidebar menu"
            >
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>
            <span className="font-bold tracking-[0.2em] uppercase text-sm sm:text-base text-white">
              ASADULLAH CMS
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 bg-white/10 text-gray-400 border border-white/10">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
            >
              <span>Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 p-6 sm:p-10 max-w-7xl w-full mx-auto animate-fadeIn">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
