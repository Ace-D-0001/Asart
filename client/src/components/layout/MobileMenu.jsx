import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const MobileMenu = ({ isOpen, onClose, navItems }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const menuVariants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    open: {
      opacity: 1,
      y: '0%',
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, y: 25 },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="fixed inset-0 z-50 bg-fg text-bg flex flex-col justify-between px-8 py-10 md:hidden"
        >
          {/* Top Bar inside overlay */}
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-display text-xl font-semibold tracking-super-wide text-bg">
                ASADULLAH
              </span>
              <span className="text-[9px] tracking-widest uppercase text-bg/60">
                Architecture / Research / Design
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-bg hover:opacity-75 transition-opacity"
              aria-label="Close menu"
            >
              <X className="w-7 h-7 stroke-[1.5]" />
            </button>
          </div>

          {/* Staggered Navigation Links */}
          <nav className="flex flex-col space-y-6 my-auto">
            {navItems.map((item) => (
              <motion.div key={item.path} variants={itemVariants}>
                <NavLink
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `font-display text-3xl sm:text-4xl font-light tracking-tight transition-colors ${
                      isActive ? 'text-bg font-normal pl-4 border-l border-bg' : 'text-bg/60 hover:text-bg'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          {/* Mobile Overlay Footer */}
          <motion.div variants={itemVariants} className="pt-8 border-t border-bg/15 text-xs text-bg/60 space-y-2">
            <p className="font-mono text-[11px]">Dhaka, Bangladesh</p>
            <p>studio@asadullah.com</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
