import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const Footer = ({ settings = null }) => {
  const currentYear = new Date().getFullYear();

  const siteName = settings?.siteName || 'ASADULLAH';
  const tagline = settings?.tagline || 'Architecture / Spatial Design / Research';
  const address = settings?.address || 'Jagonnathpur, Vatara, Khilkhet, Dhaka, Bangladesh';
  const email = settings?.email || 'asadullah2305031003@diu.edu.bd';
  const phone = settings?.phone || '+880 1831 350583';
  const instagramUrl = settings?.instagramUrl || 'https://instagram.com';
  const facebookUrl = settings?.facebookUrl || 'https://facebook.com';
  const linkedinUrl = settings?.linkedinUrl || 'https://linkedin.com';

  return (
    <footer className="bg-black text-white border-t border-white/10 mt-auto transition-colors font-condensed">
      <div className="max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-extrabold text-3xl sm:text-4xl tracking-tight uppercase block text-white">
              {siteName}
            </span>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-light">
              {tagline}
            </p>
            <p className="text-sm text-gray-400 font-light max-w-md pt-2 leading-relaxed">
              Rooted to place, climate, geography, and local craftsmanship. An architecture practice committed to ecological sustainability and humanitarian design.
            </p>
          </div>

          {/* Studio Coordinates */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 pb-1">
              Studio
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              {address}
            </p>
            <p className="text-sm text-gray-400 pt-1 font-light">
              <span className="text-gray-500">Tel: </span>
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                {phone}
              </a>
            </p>
            <p className="text-sm text-gray-400 font-light">
              <span className="text-gray-500">Email: </span>
              <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                {email}
              </a>
            </p>
          </div>

          {/* Social & Connect */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300 pb-1">
              Network
            </h4>
            <ul className="space-y-2 text-sm text-gray-400 font-light list-none p-0 m-0">
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {currentYear} {siteName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#contact-section" className="hover:text-white transition-colors">
              Contact & Inquiries
            </a>
            <Link to="/asadullah/login" className="hover:text-white transition-colors text-[11px] uppercase tracking-wider text-gray-400 border border-white/20 px-2 py-0.5 rounded-sm">
              Admin Portal (asadullah/login)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
