import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/motion';
import { hiddenPlaces } from '../data/landmarks';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';
import { photo } from '../lib/img';

export default function HiddenBeauty() {
  const { lang, reduceMotion } = useApp();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = wrap.current;
    const tr = track.current;
    if (!section || !tr) return;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, tr.scrollWidth - window.innerWidth + 40);
      // In RTL the flex track lays out right-to-left and overflows to the left,
      // so the scrub has to travel the other way to reveal the next frame.
      const travel = () =>
        (getComputedStyle(document.documentElement).direction === 'rtl' ? 1 : -1) * getDistance();
      const tween = gsap.to(tr, {
        x: () => travel(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + getDistance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(hiddenPlaces.length - 1, Math.round(self.progress * (hiddenPlaces.length - 1)));
            setActive(idx);
          },
        },
      });
      return () => tween.kill();
    }, section);
    return () => ctx.revert();
  }, [reduceMotion, lang]);

  return (
    <section id="hidden" ref={wrap} className="hz" style={{ background: 'var(--surface)' }}>
      <div className="wrap pt-24 pb-10">
        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <span className="eyebrow">
              <span className="section-index">{ui.hidden.index}</span> — {lang === 'en' ? 'Beyond the postcard' : 'أبعد من الصورة'}
            </span>
            <h2 className="display mt-3 h-section" >
              {t(ui.hidden.title, lang)}
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <p className="lede !text-[0.95rem]">{t(ui.hidden.intro, lang)}</p>
            <div className="flex items-center gap-3 text-[0.7rem] tracking-[0.2em] uppercase" style={{ color: 'var(--muted)' }}>
              <span className="hz-num" dir="ltr">{String(active + 1).padStart(2, '0')} / {String(hiddenPlaces.length).padStart(2, '0')}</span>
              <span className="h-px w-10" style={{ background: 'var(--line-strong)' }} />
              <span>{t(ui.hidden.drag, lang)}</span>
            </div>
          </div>
        </div>
      </div>

      <div ref={track} className="hz-track pb-20">
        {hiddenPlaces.map((p, i) => (
          <article key={p.id} className="hz-item" data-active={active === i}>
            <img src={photo(p.photo)} alt={t(p.name, lang)} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" />
            <div className="hz-cap">
              <div className="flex items-center justify-between">
                <span className="hz-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[0.66rem] tracking-[0.18em] uppercase text-white/70">{t(p.cat, lang)}</span>
              </div>
              <div className="mt-2" style={{ fontFamily: lang === 'en' ? 'var(--font-display)' : 'var(--font-ar-display)', fontSize: 'clamp(1.4rem,2vw,1.9rem)', lineHeight: 1.05 }}>
                {t(p.name, lang)}
              </div>
              <div className="text-[0.72rem] text-white/70">{t(p.country, lang)}</div>
              <p className="mt-2 text-[0.82rem] text-white/80 max-w-[30ch]">{t(p.note, lang)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
