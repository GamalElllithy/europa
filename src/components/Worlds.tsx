import { useState } from 'react';
import { regions } from '../data/cultures';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';
import { photo } from '../lib/img';
import { useReveal } from '../lib/motion';

export default function Worlds() {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const [i, setI] = useState(0);
  const r = regions[i];

  return (
    <section id="worlds" ref={ref} className="relative overflow-hidden" style={{ background: '#0e1210', color: '#f2ede1' }}>
      <div className="absolute inset-0">
        {regions.map((rg, idx) => (
          <img
            key={rg.id}
            src={photo(rg.photo)}
            alt={t(rg.name, lang)}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-all duration-[1200ms]"
            style={{ opacity: i === idx ? 0.55 : 0, transform: i === idx ? 'scale(1)' : 'scale(1.06)' }}
          />
        ))}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(100deg, rgba(10,14,12,0.94) 18%, rgba(10,14,12,0.62) 58%, rgba(10,14,12,0.9) 100%)' }} />
      </div>

      <div className="wrap relative section">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <span className="eyebrow !text-[rgba(242,237,225,0.7)]">{t(ui.worlds.label, lang)}</span>
          <div className="flex gap-2">
            {regions.map((rg, idx) => (
              <button
                key={rg.id}
                onClick={() => setI(idx)}
                className="h-[3px] w-10 transition-all"
                style={{ background: idx === i ? '#c17a5b' : 'rgba(242,237,225,0.25)' }}
                aria-label={t(rg.name, lang)}
              />
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="display" style={{ fontSize: 'clamp(2rem,4.6vw,4rem)', maxWidth: '16ch' }} data-reveal>
              {t(ui.worlds.title, lang)}
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-1.5 max-w-[30rem]" data-reveal>
              {regions.map((rg, idx) => (
                <button
                  key={rg.id}
                  onClick={() => setI(idx)}
                  className="text-left whitespace-nowrap transition-colors duration-300 flex items-baseline gap-2"
                  style={{
                    fontFamily: lang === 'en' ? 'var(--font-display)' : 'var(--font-ar-display)',
                    fontSize: 'clamp(1.05rem,1.5vw,1.35rem)',
                    color: idx === i ? '#f2ede1' : 'rgba(242,237,225,0.42)',
                  }}
                >
                  <span style={{ fontSize: '0.6rem', letterSpacing: '0.16em', color: idx === i ? '#c17a5b' : 'rgba(242,237,225,0.3)' }}>
                    0{idx + 1}
                  </span>
                  {t(rg.name, lang)}
                </button>
              ))}
            </div>
            <p className="lede mt-6 !text-[0.9rem] !text-[rgba(242,237,225,0.6)]" data-reveal>
              {t(ui.worlds.intro, lang)}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div key={r.id} className="animate-[fadeUp_.7s_ease]">
              <div className="text-[0.66rem] tracking-[0.2em] uppercase mb-2" style={{ color: 'rgba(242,237,225,0.55)' }}>
                {t(r.countries, lang)}
              </div>
              <h3 style={{ fontFamily: lang === 'en' ? 'var(--font-display)' : 'var(--font-ar-display)', fontSize: 'clamp(1.6rem,2.6vw,2.3rem)', lineHeight: 1.1 }}>
                {t(r.title, lang)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'rgba(242,237,225,0.72)' }}>{t(r.body, lang)}</p>
              <div className="flex gap-2 mt-5">
                {r.palette.map((c) => (
                  <span key={c} className="w-8 h-8 rounded-full border border-white/20" style={{ background: c }} />
                ))}
              </div>
              <div className="mt-5">
                <div className="text-[0.62rem] tracking-[0.2em] uppercase mb-2" style={{ color: 'rgba(242,237,225,0.5)' }}>
                  {t(ui.worlds.highlights, lang)}
                </div>
                <div className="flex flex-wrap gap-2">
                  {r.spots.map((s) => (
                    <span key={s.en} className="text-[0.75rem] px-3 py-1 rounded-full border border-white/25">{t(s, lang)}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
