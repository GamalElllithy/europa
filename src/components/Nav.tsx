import { useEffect, useRef, useState } from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';

const links = [
  { id: 'discover', key: 'discover' },
  { id: 'landmarks', key: 'landmarks' },
  { id: 'hidden', key: 'hidden' },
  { id: 'cultures', key: 'cultures' },
  { id: 'map', key: 'map' },
  { id: 'stories', key: 'stories' },
  { id: 'journey', key: 'journey' },
] as const;

export default function Nav() {
  const { lang, theme, toggleLang, toggleTheme } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string>('');
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > window.innerHeight * 0.72);
      setHidden(y > lastY.current && y > window.innerHeight * 0.9 && !open);
      lastY.current = y;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => {
    const ids = links.map((l) => l.id);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div ref={barRef} className="progress" aria-hidden />
      <header
        className={`nav ${scrolled ? 'nav--solid' : 'nav--over-hero'} ${hidden ? 'nav--hidden' : ''}`}
      >
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="nav-logo" aria-label="EUROPA">
          EUROPA
        </button>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <button key={l.id} className="nav-link" data-active={active === l.id} onClick={() => go(l.id)}>
              {t(ui.nav[l.key], lang)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="nav-link !text-[0.72rem] px-2"
            aria-label={t(ui.aria.lang, lang)}
          >
            {lang === 'en' ? 'EN | AR' : 'AR | EN'}
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={t(ui.aria.theme, lang)}>
            {theme === 'light' ? <Moon size={15} strokeWidth={1.6} /> : <Sun size={15} strokeWidth={1.6} />}
          </button>
          <span className="lg:hidden">
            <button className="icon-btn" onClick={() => setOpen((o) => !o)} aria-label={t(ui.aria.menu, lang)}>
              {open ? <X size={16} strokeWidth={1.6} /> : <Menu size={16} strokeWidth={1.6} />}
            </button>
          </span>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-center gap-4 px-8"
          style={{ background: 'var(--bg)' }}
        >
          {links.map((l, i) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="display text-left"
              style={{ fontSize: 'clamp(2rem,9vw,3.4rem)', color: active === l.id ? 'var(--accent)' : 'var(--fg)' }}
            >
              <span className="section-index mr-3">0{i + 2}</span>
              {t(ui.nav[l.key], lang)}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
