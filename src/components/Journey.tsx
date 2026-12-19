import { useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { journey } from '../data/cultures';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';
import { photo } from '../lib/img';
import { useOverlay, useReveal } from '../lib/motion';

export default function Journey() {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<string>('all');
  const [idx, setIdx] = useState<number | null>(null);
  useOverlay(idx !== null, () => setIdx(null));

  const cats = useMemo(() => {
    const set = new Map<string, { en: string; ar: string }>();
    journey.forEach((j) => set.set(j.cat.en, j.cat));
    return [{ en: 'all', ar: 'all' }, ...Array.from(set.values())];
  }, []);

  const items = useMemo(
    () => (filter === 'all' ? journey : journey.filter((j) => j.cat.en === filter)),
    [filter]
  );

  const heights = ['22rem', '16rem', '19rem', '25rem', '17rem', '21rem', '15rem', '23rem'];

  return (
    <section id="journey" className="section" ref={ref} style={{ background: 'color-mix(in srgb, var(--fg) 3%, var(--bg))' }}>
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-8">
          <div className="lg:col-span-7">
            <span className="eyebrow" data-reveal>
              <span className="section-index">{ui.journey.index}</span> — {lang === 'en' ? 'Gallery' : 'المعرض'}
            </span>
            <h2 className="display mt-4 h-section" data-reveal >
              {t(ui.journey.title, lang)}
            </h2>
          </div>
          <p className="lede lg:col-span-5" data-reveal>{t(ui.journey.intro, lang)}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6" data-reveal>
          {cats.map((c) => (
            <button
              key={c.en}
              className="chip"
              data-on={filter === c.en}
              onClick={() => setFilter(c.en)}
            >
              {c.en === 'all' ? t(ui.journey.all, lang) : t(c, lang)}
            </button>
          ))}
        </div>

        <div className="masonry">
          {items.map((j, i) => (
            <button
              key={j.id}
              className="media w-full text-left relative group"
              style={{ height: heights[i % heights.length] }}
              onClick={() => setIdx(i)}
            >
              <img src={photo(j.photo)} alt={t(j.name, lang)} loading="lazy" />
              <span className="absolute inset-0 flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(to top, rgba(8,12,10,.85), transparent 55%)' }}>
                <span className="text-white">
                  <span className="block text-[0.95rem]" style={{ fontFamily: lang === 'en' ? 'var(--font-display)' : 'var(--font-ar-display)' }}>{t(j.name, lang)}</span>
                  <span className="block text-[0.62rem] tracking-[0.18em] uppercase text-white/65">{t(j.country, lang)}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {idx !== null && items[idx] && (
        <div className="lb" onClick={() => setIdx(null)}>
          <button className="lb-close icon-btn border-white/30" onClick={() => setIdx(null)} aria-label="Close">
            <X size={18} />
          </button>
          <button
            className="absolute left-4 icon-btn border-white/25 text-white"
            onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + items.length) % items.length); }}
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <img src={photo(items[idx].photo)} alt={t(items[idx].name, lang)} onClick={(e) => e.stopPropagation()} />
          <button
            className="absolute right-4 icon-btn border-white/25 text-white"
            onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % items.length); }}
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-white/85">
            <div style={{ fontFamily: lang === 'en' ? 'var(--font-display)' : 'var(--font-ar-display)', fontSize: '1.2rem' }}>{t(items[idx].name, lang)}</div>
            <div className="text-[0.65rem] tracking-[0.2em] uppercase text-white/55">{t(items[idx].country, lang)} · {idx + 1}/{items.length}</div>
          </div>
        </div>
      )}
    </section>
  );
}
