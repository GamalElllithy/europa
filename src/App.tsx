import { useCallback } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { useSmoothScroll, ScrollTrigger } from './lib/motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Discover from './components/Discover';
import Landmarks from './components/Landmarks';
import HiddenBeauty from './components/HiddenBeauty';
import Cultures from './components/Cultures';
import EuropeMap from './components/EuropeMap';
import Worlds from './components/Worlds';
import Stories from './components/Stories';
import Journey from './components/Journey';
import Footer from './components/Footer';
import { useEffect } from 'react';

function Shell() {
  const { reduceMotion, lang } = useApp();
  useSmoothScroll(!reduceMotion);

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => clearTimeout(id);
  }, [lang]);

  const go = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="grain">
      <Nav />
      <main>
        <Hero onExplore={() => go('discover')} />
        <Intro />
        <Discover onNavigate={go} />
        <Landmarks />
        <HiddenBeauty />
        <Cultures />
        <EuropeMap />
        <Worlds />
        <Stories />
        <Journey />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
