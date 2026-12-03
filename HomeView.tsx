import { useState } from 'react';
import {
  CATEGORIES,
  KEY_FEATURED_IDS,
  TEST_METHODS,
  type TestCategoryId,
} from '../data/testMethods';

interface HomeViewProps {
  onNavigateDirectory: (category?: TestCategoryId | 'All', initialQuery?: string) => void;
  onSelectTest: (testId: string) => void;
}

export function HomeView({ onNavigateDirectory, onSelectTest }: HomeViewProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const trimmed = heroQuery.trim().toLowerCase();
  const quickMatches = trimmed
    ? TEST_METHODS.filter(
        (t) =>
          t.name.toLowerCase().includes(trimmed) ||
          t.std.toLowerCase().includes(trimmed) ||
          t.machine.toLowerCase().includes(trimmed) ||
          t.id.toLowerCase().includes(trimmed) ||
          t.cat.toLowerCase().includes(trimmed),
      ).slice(0, 8)
    : [];

  const featuredTests = KEY_FEATURED_IDS.map((id) =>
    TEST_METHODS.find((m) => m.id === id),
  ).filter((m): m is NonNullable<typeof m> => Boolean(m));

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (trimmed) {
      onNavigateDirectory('All', heroQuery.trim());
    } else {
      onNavigateDirectory('All');
    }
  }

  return (
    <>
      {/* Hero Header */}
      <section className="bg-primary text-on-primary border-b border-primary-hover">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-12 md:py-16 flex flex-col gap-gutter-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-accent text-on-accent font-mono text-mono-sm whitespace-nowrap">
                ISO / SATRA ACCREDITED
              </span>
              <span className="font-label text-label-md text-primary-container">
                DSI Samson Industries QA
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              DSI SMART LAB
            </h1>
            <p className="font-body text-body-lg text-primary-container text-pretty max-w-2xl">
              Footwear Physical Testing &amp; Quality Assurance Information System. Instant standard references, machine diagnostics, and failure analysis for laboratory engineers.
            </p>
          </div>

          {/* Quick Search Input Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl relative">
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[22px] text-on-surface-variant absolute left-3.5 pointer-events-none"
              >
                search
              </span>
              <input
                id="hero-search"
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                aria-label="Search by SATRA TM, ISO standard, test name, or machine name"
                placeholder="Search by SATRA TM, ISO standard, test name, or machine name..."
                className="w-full pl-11 pr-36 py-3.5 rounded bg-surface text-on-surface border border-outline focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent font-body text-body-md placeholder:text-on-surface-variant"
              />
              <button
                type="button"
                onClick={() => onNavigateDirectory('All', heroQuery.trim() || undefined)}
                className="absolute right-2 px-gutter-md py-2 rounded-sm bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-100 whitespace-nowrap cursor-pointer"
              >
                Browse All 47
              </button>
            </div>

            {searchFocused && trimmed.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-surface text-on-surface rounded-md border border-outline-variant shadow-lg z-20 divide-y divide-outline-variant max-h-72 overflow-y-auto">
                {quickMatches.length === 0 ? (
                  <div className="px-gutter-md py-3 font-body text-body-md text-on-surface-variant flex items-center justify-between gap-2">
                    <span>No direct match found for &ldquo;{heroQuery.trim()}&rdquo;</span>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onNavigateDirectory('All', heroQuery.trim());
                      }}
                      className="text-primary underline font-label text-label-md shrink-0 cursor-pointer"
                    >
                      Search all 47
                    </button>
                  </div>
                ) : (
                  quickMatches.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onSelectTest(t.id);
                      }}
                      className="w-full text-left px-gutter-md py-3 hover:bg-surface-container flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-title text-title-md text-on-surface truncate">
                          {t.name}
                        </div>
                        <div className="font-body text-body-sm text-on-surface-variant truncate">
                          {t.machine} · <span className="font-mono">{t.id}</span>
                        </div>
                      </div>
                      <span className="font-mono text-mono-sm text-accent shrink-0">
                        {t.std}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </form>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
            <div className="bg-primary-hover rounded border border-primary-container/20 px-gutter-md py-3.5 flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-[24px] text-primary-container shrink-0" aria-hidden="true">
                fact_check
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-primary tabular-nums">
                  47 Standardized Testing Methods
                </span>
                <span className="font-body text-body-sm text-primary-container">
                  Physical, Chemical &amp; Component QA
                </span>
              </div>
            </div>
            <div className="bg-primary-hover rounded border border-primary-container/20 px-gutter-md py-3.5 flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-[24px] text-primary-container shrink-0" aria-hidden="true">
                verified
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-primary">
                  SATRA &amp; ISO Compliant
                </span>
                <span className="font-body text-body-sm text-primary-container">
                  Calibrated International Protocols
                </span>
              </div>
            </div>
            <div className="bg-primary-hover rounded border border-primary-container/20 px-gutter-md py-3.5 flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-[24px] text-primary-container shrink-0" aria-hidden="true">
                qr_code_2
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-primary">
                  Instant QR Machine Diagnostics
                </span>
                <span className="font-body text-body-sm text-primary-container">
                  Mobile-Ready Floor Reference
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid (6 Visual Card Tiles) */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-lg">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Testing Categories
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Select a testing discipline to filter laboratory machines and SATRA/ISO protocols.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateDirectory('All')}
            className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:underline cursor-pointer self-start md:self-auto whitespace-nowrap"
          >
            <span>View Full Directory</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onNavigateDirectory(category.id)}
              className="group bg-surface rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-100 flex flex-col justify-between gap-gutter-md h-full text-left cursor-pointer"
            >
              <div className="flex items-center justify-between gap-gutter-sm w-full">
                <div className="w-11 h-11 rounded bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    {category.icon}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {category.countLabel}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {category.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Recent & Key Tests Section */}
      <section className="bg-surface border-t border-b border-outline-variant w-full">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
          <div className="flex flex-col gap-1 mb-gutter-lg">
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Recent &amp; Key Tests
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Direct access to high-frequency production QA protocols and QR machine sheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {featuredTests.map((test) => (
              <article
                key={test.id}
                className="bg-background rounded-md border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
              >
                <header className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm px-2 py-0.5 rounded-sm bg-accent text-on-accent whitespace-nowrap">
                      {test.std}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">
                      {test.id}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {test.name}
                  </h3>
                </header>
                <p className="font-body text-body-md text-on-surface-variant">
                  {test.purpose}
                </p>
                <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-2">
                  <span className="font-body text-body-sm text-on-surface-variant truncate">
                    {test.machine}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectTest(test.id)}
                    className="font-label text-label-lg text-primary hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Open Protocol
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Laboratory Section */}
      <section id="about-lab" className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section w-full">
        <div className="bg-surface rounded-md border border-outline-variant p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-center">
          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              About DSI Smart Lab
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              DSI Smart Lab bridges physical footwear testing equipment with instant digital quality assurance knowledge. Every calibrated testing machine carries a QR tag linking directly to its operating principle, specimen preparation, and failure-mode diagnostics.
            </p>
          </div>
          <div className="flex md:justify-end">
            <button
              type="button"
              onClick={() => onNavigateDirectory('All')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-100 font-label text-label-lg cursor-pointer whitespace-nowrap"
            >
              Open Master Directory
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
