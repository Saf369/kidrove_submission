import React, { useState, useEffect } from 'react';
import { Search, Heart, User, Menu, X } from 'lucide-react';

const COLORS = ['#EF4444','#F97316','#EAB308','#22C55E','#3B82F6','#A855F7'];
const WORD   = 'Kidrove';

const CandyLogo: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => (
  <span
    className={size === 'lg' ? 'text-3xl font-black' : 'text-xl font-black'}
    style={{ fontFamily: "'Nunito', sans-serif", letterSpacing: '-0.02em' }}
  >
    {WORD.split('').map((ch, i) => (
      <span key={i} style={{ color: COLORS[i % COLORS.length] }}>{ch}</span>
    ))}
  </span>
);

const NAV_LINKS = [
  { label: 'Find Activities', href: '#activities' },
  { label: 'Blog',            href: '#' },
  { label: '✨ KidroveJr',   href: '#', accent: true },
  { label: 'FAQ',             href: '#faq' },
  { label: 'Get In Touch',    href: '#contact' },
];

const SiteNavbar: React.FC = () => {
  const [menuOpen, setMenuOpen]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setMenuOpen(false);
    if (href === '#') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`bg-white sticky top-0 z-50 transition-shadow duration-200 ${scrolled ? 'shadow-md' : 'shadow-sm border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-5 flex items-center h-16 gap-4">
        {/* Logo */}
        <button onClick={() => go('#')} className="flex-shrink-0 focus:outline-none">
          <CandyLogo />
        </button>

        {/* Centre nav (desktop) */}
        <nav className="hidden lg:flex items-center justify-center gap-0.5 flex-1">
          {NAV_LINKS.map(l => (
            <button
              key={l.label}
              onClick={() => go(l.href)}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                l.accent
                  ? 'text-teal-700 bg-teal-50 hover:bg-teal-100'
                  : 'text-gray-600 hover:text-teal-600 hover:bg-gray-50'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 ml-auto">
          <button
            className="hidden sm:flex w-9 h-9 rounded-full bg-pink-50 items-center justify-center text-pink-500 hover:bg-pink-100 transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            className="hidden sm:flex w-9 h-9 rounded-full bg-gray-50 items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-50 transition-colors"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4" />
          </button>
          <button
            onClick={() => go('#contact')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-black text-white transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg,#0d9488,#14b8a6)', fontFamily: "'Nunito',sans-serif" }}
          >
            <User className="w-3.5 h-3.5" /> Login
          </button>
          {/* Hamburger */}
          <button
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-5 h-5 text-gray-600" /> : <Menu className="w-5 h-5 text-gray-600" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-80' : 'max-h-0'}`}>
        <div className="bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-1">
          {NAV_LINKS.map(l => (
            <button key={l.label} onClick={() => go(l.href)}
              className="text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors">
              {l.label}
            </button>
          ))}
          <button onClick={() => go('#contact')}
            className="mt-2 flex items-center justify-center gap-1.5 py-2.5 text-sm font-black text-white rounded-xl"
            style={{ background: 'linear-gradient(135deg,#0d9488,#14b8a6)' }}>
            <User className="w-4 h-4" /> Login
          </button>
        </div>
      </div>
    </header>
  );
};

export { CandyLogo };
export default SiteNavbar;
