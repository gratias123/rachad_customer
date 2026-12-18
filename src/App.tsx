import React, { useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExpertisesPage } from './pages/ExpertisesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContributionsPage } from './pages/ContributionsPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { TrainingsPage } from './pages/TrainingsPage';
import { ContactPage } from './pages/ContactPage';
import type { WikimediaApiPayload } from './types/portfolio';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [wikiData, setWikiData] = useState<WikimediaApiPayload | null>(null);
  const [wikiLoading, setWikiLoading] = useState<boolean>(true);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/wikimedia/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: WikimediaApiPayload | null) => {
        if (active && data?.ok) {
          setWikiData(data);
        }
      })
      .catch(() => {
        // Silent fallback handled via optional chaining in views
      })
      .finally(() => {
        if (active) setWikiLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const navigate = (targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} wikiData={wikiData} />;
    }
    if (currentPath === '/a-propos') {
      return <AboutPage onNavigate={navigate} wikiData={wikiData} />;
    }
    if (currentPath === '/expertises') {
      return <ExpertisesPage onNavigate={navigate} />;
    }
    if (currentPath === '/projets') {
      return <ProjectsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/projets/')) {
      const slug = currentPath.replace('/projets/', '');
      return <ProjectsPage selectedSlug={slug} onNavigate={navigate} />;
    }
    if (currentPath === '/contributions') {
      return <ContributionsPage wikiData={wikiData} loading={wikiLoading} />;
    }
    if (currentPath === '/publications') {
      return <PublicationsPage wikiData={wikiData} />;
    }
    if (currentPath === '/formations') {
      return <TrainingsPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    return <HomePage onNavigate={navigate} wikiData={wikiData} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EA] text-[#262B29]">
      <TopBar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer
        onNavigate={navigate}
        syncedAt={wikiData?.analysis?.sourceSyncedAt}
      />
    </div>
  );
}
