import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  BookOpen,
  Library,
  Trophy,
  Settings,
  LogOut,
  ExternalLink,
  X,
  Compass,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const AdminSidebar = ({ isOpen, onClose }) => {
  const { admin, logout } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      success('Logged out successfully');
      navigate('/asadullah/login');
    } catch (err) {
      console.error(err);
    }
  };

  const navLinks = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Studio Profile', path: '/admin/studio', icon: Building2 },
    { label: 'Awards & Honors', path: '/admin/awards', icon: Trophy },
    { label: 'Publications', path: '/admin/publications', icon: Library },
    { label: 'Site Settings & Contact', path: '/admin/settings', icon: Settings },
    { label: 'Projects / Works', path: '/admin/works', icon: FolderKanban, badge: 'Curation' },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-black text-white flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-white/10 font-condensed ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <Link to="/admin" className="block group">
              <span className="font-extrabold text-2xl tracking-tight uppercase text-white group-hover:text-gray-300 transition-colors">
                ASADULLAH
              </span>
              <span className="block text-[10px] font-mono tracking-[0.25em] text-gray-400 uppercase mt-0.5">
                Studio CMS Engine
              </span>
            </Link>

            <button
              onClick={onClose}
              className="lg:hidden p-1 text-gray-400 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="p-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500 px-3 mb-2 block">
              Manage Sections
            </span>
            <nav className="space-y-1">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3 py-2.5 text-xs uppercase tracking-wider transition-colors border ${
                        isActive
                          ? 'bg-white text-black font-bold border-white'
                          : 'text-gray-400 hover:text-white hover:bg-white/5 border-transparent'
                      }`
                    }
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 stroke-[1.5]" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="text-[9px] uppercase tracking-widest px-1.5 py-0.5 bg-white/10 text-gray-400 font-mono border border-white/10">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Live Site Preview & User Info Footer */}
        <div className="p-4 border-t border-white/10 space-y-4">
          <div className="space-y-1">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between px-3 py-2 bg-white/5 hover:bg-white/10 text-xs text-gray-300 uppercase tracking-wider transition-colors border border-white/10"
            >
              <div className="flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-gray-400" />
                <span>View Live Site</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
            </Link>

            <Link
              to="/#studio-section"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between px-3 py-1.5 text-[11px] text-gray-400 hover:text-white uppercase tracking-wider transition-colors"
            >
              <span>View Studio Profile</span>
              <ExternalLink className="w-3 h-3 text-gray-500" />
            </Link>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
            <div className="truncate pr-2">
              <span className="block font-medium text-white truncate text-xs">
                {admin?.name || 'Asadullah'}
              </span>
              <span className="block text-[10px] text-gray-500 truncate font-mono">
                {admin?.email || 'admin@asadullah.com'}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="p-1.5 text-gray-400 hover:text-red-400 transition-colors"
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
