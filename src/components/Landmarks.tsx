import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { landmarks } from '../data/landmarks';
import type { Landmark } from '../data/types';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';
import { photo } from '../lib/img';
import { useOverlay, useReveal } from '../lib/motion';

const layout = [
  'lg:col-span-7 h-[clamp(19rem,34vw,30rem)]',
  'lg:col-span-5 h-[clamp(19rem,34vw,30rem)]',
  'lg:col-span-4 h-[clamp(14rem,22vw,20rem)]',
  'lg:col-span-4 h-[clamp(14rem,22vw,20rem)]',
  'lg:col-span-4 h-[clamp(14rem,22vw,20rem)]',
  'lg:col-span-12 h-[clamp(16rem,28vw,26rem)]',
  'lg:col-span-3 h-[clamp(13rem,18vw,17rem)]',
  'lg:col-span-3 h-[clamp(13rem,18vw,17rem)]',
  'lg:col-span-3 h-[clamp(13rem,18vw,17rem)]',
  'lg:col-span-3 h-[clamp(13rem,18vw,17rem)]',
];

export default function Landmarks() {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const [open, setOpen] = useState<Landmark | null>(null);
  const down = useRef<{ x: number; y: number } | null>(null);
  useOverlay(!!open, () => setOpen(null));

  return (
    <section id="landmarks" className="section" ref={ref} style={{ background: 'color-mix(in srgb, var(--fg) 3%, var(--bg))' }}>
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8">
            <span className="eyebrow" data-reveal>
              <span className="section-index">{ui.landmarks.index}</span> — {lang === 'en' ? 'Landmarks' : 'المعالم'}
            </span>
            <h2 className="display mt-4 h-section" data-reveal >
              {t(ui.landmarks.title, lang)}
            </h2>
          </div>
          <p className="lede lg:col-span-4" data-reveal>{t(ui.landmarks.intro, lang)}</p>
        </div>

        <div className="mag">
          {landmarks.map((l, i) => (
            <button
              key={l.id}
              data-reveal
              onPointerDown={(e) => { down.current = { x: e.clientX, y: e.clientY }; }}
              onClick={(e) => {
                const d = down.current;
                if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return;
                setOpen(l);
              }}
              className={`lm ${layout[i]} group`}
            >
              <img src={photo(l.photo)} alt={t(l.name, lang)} loading={i < 3 ? 'eager' : 'lazy'} />
              <span className="lm-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="lm-info">
                <div className="lm-country">{t(l.country, lang)} · {l.year}</div>
                <div className="lm-title">{t(l.name, lang)}</div>
                <div className="flex items-center gap-2 mt-2 text-[0.72rem] text-white/80">
                  {t(ui.landmarks.discover, lang)} <ArrowUpRight size={12} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <>
          <div className="modal-scrim" onClick={() => setOpen(null)} />
          <div className="modal" role="dialog" aria-modal="true">
            <div className="relative">
              <img src={photo(open.photo)} alt={t(open.name, lang)} className="w-full object-cover" style={{ height: 'clamp(16rem,38vw,30rem)' }} />
              <button className="absolute top-4 right-4 icon-btn bg-black/40 border-white/30 text-white" onClick={() => setOpen(null)} aria-label={t(ui.landmarks.close, lang)}>
                <X size={16} />
              </button>
            </div>
            <div className="p-6 md:p-12 grid md:grid-cols-12 gap-8">
              <div className="md:col-span-4">
                <div className="eyebrow mb-3">{t(open.country, lang)}</div>
                <h3 className="display" style={{ fontSize: 'clamp(1.9rem,3.4vw,3rem)' }}>{t(open.name, lang)}</h3>
                <div className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
                  {t(ui.landmarks.built, lang)}: {open.year}
                </div>
              </div>
              <div className="md:col-span-8">
                <p className="text-lg leading-relaxed" style={{ fontFamily: lang === 'en' ? 'var(--font-accent)' : 'var(--font-ar-body)', fontStyle: lang === 'en' ? 'italic' : 'normal' }}>
                  {t(open.story, lang)}
                </p>
                <p className="mt-5 text-sm" style={{ color: 'var(--muted)' }}>{t(open.short, lang)}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
