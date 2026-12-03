import { useState, useEffect } from 'react';
import { Navbar, type ActiveRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { DirectoryView } from './components/DirectoryView';
import { TestDetailView } from './components/TestDetailView';
import { TEST_METHODS, type TestCategoryId } from './data/testMethods';

function getInitialStateFromUrl(): {
  route: ActiveRoute;
  testId: string;
  category: TestCategoryId | 'All';
  mobileQr: boolean;
} {
  if (typeof window === 'undefined') {
    return { route: 'home', testId: 'DSI-MC-001', category: 'All', mobileQr: false };
  }
  const params = new URLSearchParams(window.location.search);
  const testParam = params.get('test');
  const catParam = params.get('cat') as TestCategoryId | null;
  const viewParam = params.get('view');

  if (testParam && TEST_METHODS.some((m) => m.id === testParam)) {
    return {
      route: 'detail',
      testId: testParam,
      category: 'All',
      mobileQr: window.innerWidth < 768,
    };
  }
  if (catParam || viewParam === 'directory') {
    return {
      route: 'directory',
      testId: 'DSI-MC-001',
      category: catParam ?? 'All',
      mobileQr: false,
    };
  }
  return { route: 'home', testId: 'DSI-MC-001', category: 'All', mobileQr: false };
}

export default function App() {
  const initial = getInitialStateFromUrl();
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>(initial.route);
  const [selectedTestId, setSelectedTestId] = useState<string>(initial.testId);
  const [activeCategory, setActiveCategory] = useState<TestCategoryId | 'All'>(initial.category);
  const [directoryQuery, setDirectoryQuery] = useState<string>('');
  const [mobileQrMode, setMobileQrMode] = useState<boolean>(initial.mobileQr);

  useEffect(() => {
    function handlePopState() {
      const next = getInitialStateFromUrl();
      setActiveRoute(next.route);
      setSelectedTestId(next.testId);
      setActiveCategory(next.category);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigateHome() {
    setActiveRoute('home');
    setMobileQrMode(false);
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateAbout() {
    if (activeRoute !== 'home') {
      setActiveRoute('home');
      setMobileQrMode(false);
      window.history.pushState({}, '', '/#about-lab');
      setTimeout(() => {
        document.getElementById('about-lab')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('about-lab')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function navigateDirectory(category: TestCategoryId | 'All' = 'All', query?: string) {
    setActiveCategory(category);
    if (query !== undefined) {
      setDirectoryQuery(query);
    } else if (category !== 'All') {
      setDirectoryQuery('');
    }
    setActiveRoute('directory');
    setMobileQrMode(false);
    const url = category === 'All' ? '/?view=directory' : `/?cat=${encodeURIComponent(category)}`;
    window.history.pushState({}, '', url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateTestDetail(testId: string, openInMobileQr = false) {
    setSelectedTestId(testId);
    setActiveRoute('detail');
    setMobileQrMode(openInMobileQr || (typeof window !== 'undefined' && window.innerWidth < 768));
    window.history.pushState({}, '', `/?test=${encodeURIComponent(testId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const selectedMethod =
    TEST_METHODS.find((m) => m.id === selectedTestId) ?? TEST_METHODS[0];

  // When mobile QR diagnostic mode is active on detail route, render the compact Stitch QR Mobile shell directly
  if (activeRoute === 'detail' && mobileQrMode) {
    return (
      <TestDetailView
        method={selectedMethod}
        mobileQrMode={true}
        onToggleMobileQrMode={setMobileQrMode}
        onBackToDirectory={() => navigateDirectory(activeCategory)}
        onSelectTest={(id) => navigateTestDetail(id, true)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Navbar
        activeRoute={activeRoute}
        onNavigateHome={navigateHome}
        onNavigateAbout={navigateAbout}
        onNavigateDirectory={(cat) => navigateDirectory(cat)}
        onNavigateQrSample={() => navigateTestDetail(selectedTestId, true)}
      />

      <main className="flex-1 flex flex-col">
        {activeRoute === 'home' && (
          <HomeView
            onNavigateDirectory={navigateDirectory}
            onSelectTest={(id) => navigateTestDetail(id, false)}
          />
        )}

        {activeRoute === 'directory' && (
          <DirectoryView
            activeCategory={activeCategory}
            searchQuery={directoryQuery}
            onCategoryChange={setActiveCategory}
            onSearchChange={setDirectoryQuery}
            onSelectTest={(id) => navigateTestDetail(id, false)}
          />
        )}

        {activeRoute === 'detail' && (
          <TestDetailView
            method={selectedMethod}
            mobileQrMode={false}
            onToggleMobileQrMode={setMobileQrMode}
            onBackToDirectory={() => navigateDirectory(activeCategory)}
            onSelectTest={(id) => navigateTestDetail(id, false)}
          />
        )}
      </main>

      <Footer onNavigateDirectory={() => navigateDirectory('All')} />
    </div>
  );
}
