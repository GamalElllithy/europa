import { useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useOverlay } from '../lib/motion';
import { ui, t } from '../i18n/ui';
import { journey } from '../data/cultures';
import { landmarks } from '../data/landmarks';

export default function Footer() {
  const { lang } = useApp();
  const [credits, setCredits] = useState(false);
  useOverlay(credits, () => setCredits(false));

  return (
    <footer className="footer">
      <div className="wrap pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <div className="display" style={{ fontSize: 'clamp(3rem,10vw,8rem)', lineHeight: 0.9 }}>EUROPA</div>
            <div className="accent-serif mt-2" style={{ fontSize: 'clamp(1rem,2vw,1.5rem)', color: 'var(--accent)' }}>
              {t(ui.tagline, lang)}
            </div>
            <p className="mt-6 text-sm max-w-[40ch]" style={{ color: 'color-mix(in srgb, var(--bg) 62%, transparent)' }}>
              {t(ui.footer.line, lang)}
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="text-[0.62rem] tracking-[0.22em] uppercase mb-4" style={{ color: 'color-mix(in srgb, var(--bg) 50%, transparent)' }}>
              {lang === 'en' ? 'Sections' : 'الأقسام'}
            </div>
            <ul className="space-y-2 text-sm">
              {(['discover', 'landmarks', 'hidden', 'cultures', 'map', 'stories', 'journey'] as const).map((k) => (
                <li key={k}>
                  <button onClick={() => document.getElementById(k)?.scrollIntoView({ behavior: 'smooth' })}>
                    {t(ui.nav[k], lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="text-[0.62rem] tracking-[0.22em] uppercase mb-4" style={{ color: 'color-mix(in srgb, var(--bg) 50%, transparent)' }}>
              {lang === 'en' ? 'Project' : 'المشروع'}
            </div>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setCredits(true)}>{t(ui.footer.credits, lang)}</button></li>
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2">
                {t(ui.footer.back, lang)} <ArrowUp size={13} />
              </button></li>
            </ul>
            <p className="mt-6 text-[0.7rem] leading-relaxed" style={{ color: 'color-mix(in srgb, var(--bg) 45%, transparent)' }}>
              {t(ui.footer.disclaimer, lang)}
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 flex flex-wrap items-center justify-between gap-3 text-[0.68rem]" style={{ borderTop: '1px solid color-mix(in srgb, var(--bg) 18%, transparent)', color: 'color-mix(in srgb, var(--bg) 50%, transparent)' }}>
          <span>{t(ui.footer.built, lang)}</span>
          <span>© {new Date().getFullYear()} EUROPA — {lang === 'en' ? 'Beyond the Postcard' : 'أبعد من مجرد صورة'}</span>
        </div>
      </div>

      {credits && (
        <>
          <div className="modal-scrim" onClick={() => setCredits(false)} />
          <div className="modal" role="dialog" aria-modal="true">
            <div className="p-6 md:p-10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="display" style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)' }}>{t(ui.footer.credits, lang)}</h3>
                  <p className="mt-3 text-sm max-w-[62ch]" style={{ color: 'var(--muted)' }}>{t(ui.footer.creditsBody, lang)}</p>
                </div>
                <button className="icon-btn" onClick={() => setCredits(false)} aria-label="Close"><X size={16} /></button>
              </div>
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-2 text-[0.75rem]">
                {[...landmarks.map((l) => ({ photo: l.photo, name: l.name })), ...journey.map((j) => ({ photo: j.photo, name: j.name }))]
                  .filter((v, i, a) => a.findIndex((x) => x.photo === v.photo) === i)
                  .map((v) => (
                    <a
                      key={v.photo}
                      href={`https://www.pexels.com/search/${encodeURIComponent(v.photo.replace(/-/g, ' '))}/`}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center gap-2 py-1 hover:opacity-70"
                      style={{ color: 'var(--muted)' }}
                    >
                      <img src={`${import.meta.env.BASE_URL}photos/${v.photo}.jpg`} alt="" loading="lazy" className="w-8 h-8 object-cover" />
                      <span>{t(v.name, lang)}</span>
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </>
      )}
    </footer>
  );
}
