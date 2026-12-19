import { useEffect, useRef } from 'react';
import SplitType from 'split-type';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/motion';
import { photo } from '../lib/img';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';

export default function Hero({ onExplore }: { onExplore: () => void }) {
  const { lang, reduceMotion } = useApp();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    if (reduceMotion) {
      gsap.set(el.querySelectorAll('[data-hero-img], .hero-char, [data-sub], [data-meta] > *, [data-plate], [data-cue], [data-headline]'), { clearProps: 'all', opacity: 1 });
      return;
    }

    const headline = el.querySelector('[data-headline]') as HTMLElement | null;
    let split: SplitType | null = null;
    if (headline) split = new SplitType(headline, { types: 'words,lines', lineClass: 'overflow-hidden' });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('[data-shade]', { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0)
        .fromTo('[data-hero-img]', { clipPath: 'inset(0 0 100% 0)', scale: 1.14 }, { clipPath: 'inset(0 0 0% 0)', scale: 1.06, duration: 1.9, ease: 'power2.inOut' }, 0.1)
        .fromTo('.hero-char', { yPercent: 118, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, stagger: 0.045 }, 0.8)
        .fromTo('[data-sub]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1 }, 1.3)
        .fromTo(split ? split.words : '[data-headline]', { yPercent: 108, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.055 }, 1.0)
        .fromTo('[data-meta] > *', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 1.45)
        .fromTo('[data-plate]', { opacity: 0, y: 44, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 1.5, stagger: 0.16 }, 1.15)
        .fromTo('[data-cue]', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.85);

      gsap.to('[data-hero-img]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('[data-plate]', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('[data-hero-content]', { yPercent: -10, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
    }, el);

    ScrollTrigger.refresh();
    return () => { ctx.revert(); split?.revert(); };
  }, [lang, reduceMotion]);

  const letters = 'EUROPA'.split('');

  return (
    <section id="top" ref={root} className="hero">
      <div className="hero-media">
        <img data-hero-img src={photo('hero-prague')} alt="Prague at golden hour, Charles Bridge and the castle above the Vltava" />
      </div>
      <div className="hero-shade" data-shade />

      <div className="hero-plate" data-plate style={{ top: '15%', right: '6.5%', width: 'clamp(9rem,12.5vw,14rem)', aspectRatio: '3/4' }}>
        <img src={photo('hero-venice')} alt="Venice canal at dusk" />
      </div>
      <div className="hero-plate hidden md:block" data-plate style={{ top: '36%', right: '19.5%', width: 'clamp(6.5rem,8.5vw,10rem)', aspectRatio: '1/1' }}>
        <img src={photo('dolomites')} alt="Dolomites rock faces" loading="lazy" />
      </div>

      <div className="hero-inner">
        <div data-hero-content className="w-full">
          <span className="eyebrow !text-[rgba(247,243,233,0.75)] mb-5" data-meta>
            {t(ui.hero.kicker, lang)}
          </span>

          <h1 key={'h-' + lang} data-headline className="hero-line mb-6" style={{ color: '#f7f3e9' }}>
            {t(ui.hero.line1, lang)} {t(ui.hero.line2, lang)}
          </h1>

          <div className="flex items-end justify-between gap-8 flex-wrap">
            <div>
              <div className="hero-title" aria-label="EUROPA" dir="ltr" key={'t-' + lang}>
                {letters.map((c, i) => (
                  <span className="overflow-hidden inline-block" key={i} style={{ lineHeight: 0.82 }}>
                    <span className="hero-char">{c}</span>
                  </span>
                ))}
              </div>
              <div data-sub className="hero-sub">{t(ui.tagline, lang)}</div>
            </div>

            <div data-cue className="flex flex-col items-end gap-7 pb-3">
              <button onClick={onExplore} className="btn !text-[#f7f3e9] !border-[rgba(247,243,233,0.42)]">
                {t(ui.hero.cta, lang)}
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </button>
              <div className="hero-cue">
                <span className="text-[0.6rem] tracking-[0.26em] uppercase text-[rgba(247,243,233,0.55)]">{t(ui.hero.scroll, lang)}</span>
                <span className="hero-cue-line" />
                <ArrowDown size={12} strokeWidth={1.4} className="text-[rgba(247,243,233,0.7)]" />
              </div>
            </div>
          </div>

          <div
            data-meta
            className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-4 text-[0.63rem] tracking-[0.18em] uppercase"
            style={{ borderTop: '1px solid rgba(247,243,233,0.18)', color: 'rgba(247,243,233,0.62)' }}
          >
            <span>{t(ui.hero.meta1, lang)}</span>
            <span className="hidden sm:inline">{lang === 'en' ? 'Architecture · Nature · History · Culture' : 'عمارة · طبيعة · تاريخ · ثقافة'}</span>
            <span>{t(ui.hero.meta2, lang)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
