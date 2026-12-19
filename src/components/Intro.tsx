import { useApp } from '../context/AppContext';
import { ui, t, tl } from '../i18n/ui';
import { useReveal } from '../lib/motion';

export default function Intro() {
  const { lang } = useApp();
  const ref = useReveal<HTMLDivElement>();
  const words = tl(ui.intro.marquee, lang);

  return (
    <section className="relative" ref={ref}>
      <div className="wrap section !pb-10">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-2">
            <span className="eyebrow" data-reveal>01 — {lang === 'en' ? 'The idea' : 'الفكرة'}</span>
          </div>
          <div className="lg:col-span-10">
            <p className="display" data-reveal style={{ fontSize: 'clamp(1.6rem,3.4vw,3.1rem)', lineHeight: 1.14, maxWidth: '26ch' }}>
              {t(ui.intro.lead, lang)}
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-10">
              <p className="lede" data-reveal>{t(ui.intro.body, lang)}</p>
              <div className="flex items-start gap-4" data-reveal>
                <div className="h-px w-16 mt-3" style={{ background: 'var(--accent)' }} />
                <p className="text-sm" style={{ color: 'var(--muted)', maxWidth: '34ch' }}>
                  {lang === 'en'
                    ? 'Photography is real, licensed, and credited. No AI imagery, no stock filler.'
                    : 'الصور حقيقية ومرخّصة وموثّقة. لا صور مولّدة، ولا حشو من مكتبات الصور.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i}>
              {w}
              <span style={{ color: 'var(--accent)' }}>✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
