import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cultures } from '../data/cultures';
import { useApp } from '../context/AppContext';
import { ui, t, tl } from '../i18n/ui';
import { photo } from '../lib/img';
import { useReveal } from '../lib/motion';

export default function Cultures() {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const [hover, setHover] = useState(0);
  const dims = tl(ui.cultures.dimensions, lang);
  const active = cultures[hover];

  return (
    <section id="cultures" className="section" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="eyebrow" data-reveal>
              <span className="section-index">{ui.cultures.index}</span> — {lang === 'en' ? 'Living heritage' : 'تراث حيّ'}
            </span>
            <h2 className="display mt-4 h-section" data-reveal >
              {t(ui.cultures.title, lang)}
            </h2>
          </div>
          <p className="lede lg:col-span-5" data-reveal>{t(ui.cultures.intro, lang)}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10" data-reveal>
          {dims.map((d) => (
            <span key={d} className="chip" style={{ cursor: 'default' }}>{d}</span>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            {cultures.map((c, i) => (
              <div
                key={c.id}
                data-reveal
                className="cul-row !grid-cols-[auto_1fr_auto]"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                tabIndex={0}
              >
                <span className="hz-num text-[0.7rem]" style={{ color: 'var(--muted)' }}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <div className="cul-name">{t(c.name, lang)}</div>
                  <div className="text-[0.72rem] tracking-[0.16em] uppercase mt-1" style={{ color: 'var(--muted)' }}>
                    {t(c.where, lang)}
                  </div>
                  <p className="mt-2 text-sm max-w-[46ch]" style={{ color: 'var(--muted)' }}>{t(c.line, lang)}</p>
                </div>
                <ArrowUpRight className="cul-arrow" size={18} strokeWidth={1.4} />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 hidden lg:block">
            <div className="sticky top-28">
              <div className="media" style={{ height: 'clamp(20rem,32vw,30rem)' }}>
                {cultures.map((c, i) => (
                  <img
                    key={c.id}
                    src={photo(c.photo)}
                    alt={t(c.name, lang)}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                    style={{ opacity: hover === i ? 1 : 0 }}
                  />
                ))}
              </div>
              <div className="mt-4 flex gap-4 items-start">
                <span className="section-index">{String(hover + 1).padStart(2, '0')}</span>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)', maxWidth: '38ch' }}>
                  {t(active.body, lang)}
                </p>
              </div>
            </div>
          </div>

          {/* mobile: cards with images */}
          <div className="lg:hidden grid sm:grid-cols-2 gap-4">
            {cultures.map((c) => (
              <div key={c.id} className="border" style={{ borderColor: 'var(--line)' }}>
                <div className="media" style={{ aspectRatio: '4/3' }}>
                  <img src={photo(c.photo)} alt={t(c.name, lang)} loading="lazy" />
                </div>
                <div className="p-4">
                  <div className="text-[0.9rem]" style={{ fontFamily: lang === 'en' ? 'var(--font-display)' : 'var(--font-ar-display)', fontSize: '1.2rem' }}>{t(c.name, lang)}</div>
                  <p className="text-[0.8rem] mt-1" style={{ color: 'var(--muted)' }}>{t(c.body, lang)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
