import { useMemo, useState } from 'react';
import { geoConicConformal, geoPath } from 'd3-geo';
import { RotateCcw, MapPin } from 'lucide-react';
import geo from '../data/europe.geo.json';
import { countries, countryByGeoName } from '../data/countries';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';
import { photo } from '../lib/img';
import { useReveal } from '../lib/motion';

const W = 820;
const H = 640;

export default function EuropeMap() {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const [selected, setSelected] = useState<string | null>(null);

  const { shapes, projection } = useMemo(() => {
    const proj = geoConicConformal()
      .parallels([38, 64])
      .rotate([-12, 0])
      .fitSize([W, H], geo as any);
    const pg = geoPath(proj);
    const list = (geo as any).features.map((f: any) => {
      const c = countryByGeoName(f.properties.name);
      return { d: pg(f) || '', code: c?.code || '', name: f.properties.name, centroid: pg.centroid(f) };
    });
    return { shapes: list, projection: proj };
  }, []);

  const active = countries.find((c) => c.code === selected) || null;
  const centroid = shapes.find((s) => s.code === selected)?.centroid;

  const zoom = active && centroid
    ? `translate(${W / 2} ${H / 2}) scale(1.28) translate(${-centroid[0]} ${-centroid[1]})`
    : 'translate(0 0) scale(1)';

  return (
    <section id="map" className="section" ref={ref} style={{ background: 'color-mix(in srgb, var(--fg) 3%, var(--bg))' }}>
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <span className="eyebrow" data-reveal>
              <span className="section-index">{ui.map.index}</span> — {lang === 'en' ? 'Geography' : 'الجغرافيا'}
            </span>
            <h2 className="display mt-4 h-section" data-reveal >
              {t(ui.map.title, lang)}
            </h2>
          </div>
          <p className="lede lg:col-span-5" data-reveal>{t(ui.map.intro, lang)}</p>
        </div>

        <div className="map-shell">
          <div data-reveal>
            <svg viewBox={`0 0 ${W} ${H}`} className="map-svg" role="img" aria-label="Map of Europe">
              <g style={{ transform: zoom, transition: 'transform 0.9s cubic-bezier(0.22,1,0.36,1)', transformOrigin: 'center' }}>
                {shapes.map((s) => (
                  <path
                    key={s.name}
                    d={s.d}
                    data-selected={s.code === selected}
                    data-dim={!!selected && s.code !== selected}
                    onClick={() => s.code && setSelected(s.code === selected ? null : s.code)}
                    aria-label={s.name}
                  />
                ))}
                {active && centroid && (
                  <circle className="map-pin" cx={centroid[0]} cy={centroid[1]} r={3.4} />
                )}
              </g>
            </svg>

            <div className="flex flex-wrap gap-1.5 mt-4">
              {countries.map((c) => (
                <button
                  key={c.code}
                  className="chip"
                  data-on={selected === c.code}
                  onClick={() => setSelected(selected === c.code ? null : c.code)}
                >
                  {t(c.name, lang)}
                </button>
              ))}
            </div>
          </div>

          <aside className="map-panel" data-reveal>
            {active ? (
              <div key={active.code} className="animate-[fadeUp_.6s_ease]">
                <div className="map-fig">
                  <img src={photo(active.photo)} alt={t(active.name, lang)} loading="lazy" />
                </div>
                <div className="eyebrow mb-2">{active.code}</div>
                <h3 className="display" style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)' }}>{t(active.name, lang)}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-[0.65rem] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>{t(ui.map.capital, lang)}</dt>
                    <dd className="mt-0.5">{t(active.capital, lang)}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.65rem] tracking-[0.18em] uppercase" style={{ color: 'var(--muted)' }}>{t(ui.map.landmark, lang)}</dt>
                    <dd className="mt-0.5">{t(active.landmark, lang)}</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{t(active.blurb, lang)}</p>
                <button className="btn mt-6 !h-10 !text-[0.68rem]" onClick={() => setSelected(null)}>
                  <RotateCcw size={12} /> {t(ui.map.reset, lang)}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-start gap-3 py-8">
                <MapPin size={18} style={{ color: 'var(--accent)' }} />
                <p className="text-sm" style={{ color: 'var(--muted)' }}>{t(ui.map.hint, lang)}</p>
                <p className="display" style={{ fontSize: '1.6rem', color: 'var(--muted)' }}>20 {lang === 'en' ? 'countries' : 'دولة'}</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
