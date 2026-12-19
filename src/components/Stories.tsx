import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { stories } from '../data/cultures';
import type { Story } from '../data/types';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';
import { photo } from '../lib/img';
import { useOverlay, useReveal } from '../lib/motion';

export default function Stories() {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const [open, setOpen] = useState<Story | null>(null);
  const down = useRef<{ x: number; y: number } | null>(null);
  useOverlay(!!open, () => setOpen(null));

  return (
    <section id="stories" className="section" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="eyebrow" data-reveal>
              <span className="section-index">{ui.stories.index}</span> — {lang === 'en' ? 'Reading' : 'قراءات'}
            </span>
            <h2 className="display mt-4 h-section" data-reveal >
              {t(ui.stories.title, lang)}
            </h2>
          </div>
          <p className="lede lg:col-span-5" data-reveal>{t(ui.stories.intro, lang)}</p>
        </div>

        {stories.map((s, i) => (
          <article
            key={s.id}
            data-reveal
            className="story group cursor-pointer"
            onPointerDown={(e) => { down.current = { x: e.clientX, y: e.clientY }; }}
            onClick={(e) => {
              const d = down.current;
              if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return;
              setOpen(s);
            }}
          >
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className="media" style={{ height: 'clamp(12rem,22vw,20rem)' }}>
                <img src={photo(s.photo)} alt={t(s.title, lang)} loading="lazy" />
              </div>
            </div>
            <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : ''}`}>
              <div className="flex items-center gap-3 text-[0.68rem] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>
                <span className="section-index">{String(i + 1).padStart(2, '0')}</span>
                <span>{t(s.country, lang)}</span>
                <span>·</span>
                <span>{s.minutes} {t(ui.stories.minutes, lang)}</span>
              </div>
              <h3 className="story-title mt-3">{t(s.title, lang)}</h3>
              <p className="lede mt-3 !text-[0.95rem]">{t(s.excerpt, lang)}</p>
              <span className="inline-flex items-center gap-2 mt-4 text-[0.72rem] tracking-[0.16em] uppercase" style={{ color: 'var(--accent)' }}>
                {t(ui.stories.read, lang)} <ArrowUpRight size={13} />
              </span>
            </div>
            <div className="hidden lg:block lg:col-span-1" />
          </article>
        ))}
      </div>

      {open && (
        <>
          <div className="modal-scrim" onClick={() => setOpen(null)} />
          <div className="modal" role="dialog" aria-modal="true">
            <div className="relative">
              <img src={photo(open.photo)} alt={t(open.title, lang)} className="w-full object-cover" style={{ height: 'clamp(15rem,36vw,28rem)' }} />
              <button className="absolute top-4 right-4 icon-btn bg-black/40 border-white/30 text-white" onClick={() => setOpen(null)} aria-label={t(ui.landmarks.close, lang)}>
                <X size={16} />
              </button>
            </div>
            <div className="p-6 md:p-14 max-w-[68ch]">
              <div className="eyebrow mb-3">{t(open.country, lang)} · {open.minutes} {t(ui.stories.minutes, lang)}</div>
              <h3 className="display" style={{ fontSize: 'clamp(1.9rem,3.6vw,3rem)' }}>{t(open.title, lang)}</h3>
              <p className="mt-6 text-[1.05rem] leading-[1.8]" style={{ color: 'var(--muted)' }}>{t(open.body, lang)}</p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
