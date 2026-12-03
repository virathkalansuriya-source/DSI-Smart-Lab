import { useState, useRef, useEffect } from 'react';
import { CATEGORIES, type TestCategoryId } from '../data/testMethods';

export type ActiveRoute = 'home' | 'directory' | 'detail';

interface NavbarProps {
  activeRoute: ActiveRoute;
  onNavigateHome: () => void;
  onNavigateAbout: () => void;
  onNavigateDirectory: (category?: TestCategoryId | 'All') => void;
  onNavigateQrSample: () => void;
}

export function Navbar({
  activeRoute,
  onNavigateHome,
  onNavigateAbout,
  onNavigateDirectory,
  onNavigateQrSample,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-primary text-on-primary border-b border-primary-hover shadow-sm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="flex items-center gap-gutter-sm shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
        >
          <span className="w-9 h-9 rounded-sm bg-accent text-on-accent flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              biotech
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-title-md text-on-primary tracking-tight leading-none whitespace-nowrap">
              DSI SMART LAB
            </span>
            <span className="font-label text-label-sm text-primary-container whitespace-nowrap">
              Scan, Learn &amp; Discover
            </span>
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={onNavigateHome}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${
              activeRoute === 'home'
                ? 'text-on-primary border-b-2 border-accent pb-1'
                : 'text-primary-container hover:text-on-primary'
            }`}
          >
            Home
          </button>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 font-label text-label-lg text-primary-container hover:text-on-primary transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Testing Categories</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                expand_more
              </span>
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-72 z-40">
                <div className="bg-surface text-on-surface rounded-md border border-outline-variant shadow-lg py-2 flex flex-col">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        onNavigateDirectory(cat.id);
                      }}
                      className="px-gutter-md py-2 hover:bg-surface-container font-body text-body-md text-on-surface flex items-center justify-between text-left w-full transition-colors cursor-pointer"
                    >
                      <span>{cat.id === 'Material & Aging' ? 'Material & Environmental Aging' : cat.id}</span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {cat.shortCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigateDirectory('All')}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-100 cursor-pointer ${
              activeRoute === 'directory'
                ? 'text-on-primary border-b-2 border-accent pb-1'
                : 'text-primary-container hover:text-on-primary'
            }`}
          >
            Master Test Directory
          </button>

          <button
            type="button"
            onClick={onNavigateAbout}
            className="font-label text-label-lg text-primary-container hover:text-on-primary transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            About Laboratory
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onNavigateQrSample}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-accent text-on-accent hover:opacity-90 transition-opacity duration-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              qr_code_scanner
            </span>
            <span className="font-label text-label-lg hidden sm:inline">QR Sample View</span>
            <span className="font-label text-label-md sm:hidden">QR View</span>
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-primary-hover text-on-primary"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-primary-hover border-t border-primary-container/20 px-gutter-md py-gutter-md flex flex-col gap-2">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateHome();
            }}
            className="text-left py-2 px-2 rounded font-label text-label-lg text-on-primary hover:bg-primary"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateDirectory('All');
            }}
            className="text-left py-2 px-2 rounded font-label text-label-lg text-on-primary hover:bg-primary"
          >
            Master Test Directory (47)
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateAbout();
            }}
            className="text-left py-2 px-2 rounded font-label text-label-lg text-on-primary hover:bg-primary"
          >
            About Laboratory
          </button>
        </div>
      )}
    </header>
  );
}
