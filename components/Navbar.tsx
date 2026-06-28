'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang } from '@/lib/context/LanguageContext';
import { t } from '@/lib/translations';

const NAV_LINKS = [
  { href: '#about',    labelKey: 'about'    },
  { href: '#skills',   labelKey: 'skills'   },
  { href: '#projects', labelKey: 'projects' },
  { href: '#contact',  labelKey: 'contact'  },
] as const;

export default function Navbar() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050a05]/85 backdrop-blur-xl border-b border-green-900/30 shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-1 group"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-emerald-400 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-green-500/30 group-hover:shadow-green-500/50 transition-shadow">
            BQ
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, labelKey }) => (
            <button
              key={href}
              onClick={() => handleNav(href)}
              className="text-sm text-zinc-400 hover:text-green-300 transition-colors duration-200 relative group"
            >
              {t.nav[labelKey][lang]}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-green-500 to-emerald-400 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <div className="flex items-center bg-green-950/40 border border-green-900/40 rounded-full p-1 gap-1">
            <button
              onClick={() => setLang('uz')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                lang === 'uz'
                  ? 'bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-green-300'
              }`}
            >
              UZ
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-green-300'
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg bg-green-950/30 border border-green-900/30 text-zinc-400 hover:text-green-300 transition-colors"
            onClick={() => setOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#050a05]/95 backdrop-blur-xl border-b border-green-900/20">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-2">
            {NAV_LINKS.map(({ href, labelKey }) => (
              <button
                key={href}
                onClick={() => handleNav(href)}
                className="text-left py-3 px-4 rounded-lg text-zinc-300 hover:text-green-300 hover:bg-green-950/30 transition-all text-sm"
              >
                {t.nav[labelKey][lang]}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
