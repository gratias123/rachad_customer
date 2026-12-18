import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopBarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'Accueil', path: '/' },
  { label: 'À propos', path: '/a-propos' },
  { label: 'Expertises', path: '/expertises' },
  { label: 'Projets', path: '/projets' },
  { label: 'Contributions', path: '/contributions' },
  { label: 'Publications', path: '/publications' },
  { label: 'Formations', path: '/formations' },
];

export const TopBar: React.FC<TopBarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2EA]/95 backdrop-blur-sm border-b border-[#142D29]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#142D29] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142D29]"
        >
          ABDEL KARIM
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#262B29]/80"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#142D29] ${
                  active
                    ? 'text-[#142D29] font-semibold'
                    : 'text-[#262B29]/75 hover:text-[#142D29]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#BB8955] transition-opacity duration-150 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#142D29] hover:bg-[#1E403A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D29]"
          >
            Collaborons ensemble
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#142D29] border border-[#142D29]/20 bg-[#FFFFFF]/70 hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#142D29]/12 bg-[#F5F2EA]">
          <nav
            aria-label="Navigation mobile"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`px-3 py-3 text-sm font-medium border-b border-[#142D29]/8 transition-colors ${
                    active
                      ? 'text-[#142D29] font-semibold bg-[#DCE7DF]/40'
                      : 'text-[#262B29]/80 hover:text-[#142D29]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('/contact')}
              className="mt-3 w-full py-3 px-4 text-sm font-semibold text-[#FFFFFF] bg-[#142D29] hover:bg-[#1E403A] transition-colors cursor-pointer"
            >
              Collaborons ensemble
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
