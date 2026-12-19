import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { Pause, Play, ArrowRight } from 'lucide-react';
import 'swiper/css';
import { useApp } from '../context/AppContext';
import { ui, t } from '../i18n/ui';
import { photo } from '../lib/img';
import { useReveal } from '../lib/motion';

const cats = [
  { key: 'architecture', slug: 'cat-architecture', span: 'lg:col-span-7', h: 'clamp(20rem,42vw,34rem)', target: 'landmarks' },
  { key: 'nature', slug: 'cat-nature', span: 'lg:col-span-5', h: 'clamp(20rem,42vw,34rem)', target: 'hidden' },
  { key: 'history', slug: 'cat-history', span: 'lg:col-span-4', h: 'clamp(16rem,26vw,22rem)', target: 'landmarks' },
  { key: 'culture', slug: 'cat-culture', span: 'lg:col-span-4', h: 'clamp(16rem,26vw,22rem)', target: 'cultures' },
  { key: 'cities', slug: 'cat-cities', span: 'lg:col-span-4', h: 'clamp(16rem,26vw,22rem)', target: 'map' },
] as const;

const featured = [
  { photo: 'lauterbrunnen', en: 'Lauterbrunnen', ar: 'لاوتربرونن', c: { en: 'Switzerland', ar: 'سويسرا' } },
  { photo: 'extra-porto', en: 'Ribeira, Porto', ar: 'ريبيرا، بورتو', c: { en: 'Portugal', ar: 'البرتغال' } },
  { photo: 'country-hungary', en: 'Budapest', ar: 'بودابست', c: { en: 'Hungary', ar: 'المجر' } },
  { photo: 'extra-santorini', en: 'Oia', ar: 'أويا', c: { en: 'Greece', ar: 'اليونان' } },
  { photo: 'extra-bruges', en: 'Bruges', ar: 'بروج', c: { en: 'Belgium', ar: 'بلجيكا' } },
  { photo: 'story-andalusia', en: 'The Alhambra', ar: 'قصر الحمراء', c: { en: 'Spain', ar: 'إسبانيا' } },
];

export default function Discover({ onNavigate }: { onNavigate: (id: string) => void }) {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const swiperRef = useRef<SwiperType | null>(null);
  const [playing, setPlaying] = useState(true);

  return (
    <section id="discover" className="section" ref={ref}>
      <div className="wrap">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <span className="eyebrow" data-reveal>
              <span className="section-index">{ui.discover.index}</span> — {lang === 'en' ? 'Ways in' : 'مداخل'}
            </span>
            <h2 className="display mt-4 h-section" data-reveal >
              {t(ui.discover.title, lang)}
            </h2>
          </div>
          <p className="lede lg:col-span-5" data-reveal>{t(ui.discover.intro, lang)}</p>
        </div>

        <div className="cat-grid">
          {cats.map((c, i) => (
            <button
              key={c.key}
              data-reveal
              onClick={() => onNavigate(c.target)}
              className={`cat ${c.span} group text-left`}
              style={{ height: c.h }}
            >
              <img src={photo(c.slug)} alt={t(ui.discover.items[c.key], lang)} loading={i < 2 ? 'eager' : 'lazy'} />
              <div className="cat-body">
                <span className="cat-count">{String(i + 1).padStart(2, '0')}</span>
                <span className="cat-title">{t(ui.discover.items[c.key], lang)}</span>
                <span className="cat-line">{t(ui.discover.lines[c.key], lang)}</span>
              </div>
              <span className="absolute top-5 right-5 w-9 h-9 rounded-full grid place-items-center border border-white/35 text-white/90 transition-all duration-500 group-hover:bg-white group-hover:text-black">
                <ArrowRight size={14} strokeWidth={1.6} className="rtl:rotate-180" />
              </span>
            </button>
          ))}
        </div>

        {/* featured slider */}
        <div className="mt-14" data-reveal>
          <div className="flex items-center justify-between mb-4">
            <span className="eyebrow">{t(ui.discover.featured, lang)}</span>
            <button
              className="chip flex items-center gap-2"
              onClick={() => {
                setPlaying((p) => !p);
                if (swiperRef.current) {
                  if (playing) swiperRef.current.autoplay.stop();
                  else swiperRef.current.autoplay.start();
                }
              }}
            >
              {playing ? <Pause size={11} /> : <Play size={11} />}
              {playing ? t(ui.discover.pause, lang) : t(ui.discover.play, lang)}
            </button>
          </div>
          <Swiper
            modules={[Autoplay]}
            onSwiper={(s) => (swiperRef.current = s)}
            autoplay={{ delay: 3200, disableOnInteraction: false }}
            loop
            spaceBetween={14}
            slidesPerView={1.25}
            breakpoints={{ 640: { slidesPerView: 2.2 }, 1024: { slidesPerView: 3.4 }, 1400: { slidesPerView: 4.2 } }}
          >
            {featured.map((f) => (
              <SwiperSlide key={f.photo}>
                <div className="relative overflow-hidden" style={{ height: 'clamp(11rem,17vw,15rem)' }}>
                  <img src={photo(f.photo)} alt={lang === 'en' ? f.en : f.ar} loading="lazy" className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,12,10,.8), transparent 60%)' }} />
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="text-[0.95rem]" style={{ fontFamily: 'var(--font-display)' }}>{lang === 'en' ? f.en : f.ar}</div>
                    <div className="text-[0.65rem] tracking-[0.16em] uppercase text-white/65">{t(f.c, lang)}</div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
