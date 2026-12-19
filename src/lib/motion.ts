import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

export const getLenis = () => lenis;

export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1 });
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);
    let raf = 0;
    const loop = (time: number) => {
      lenis?.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    ScrollTrigger.refresh();
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, [enabled]);
}

export function useOverlay(open: boolean, onClose: () => void) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const root = document.documentElement;
    const prevOverflow = body.style.overflow;
    const prevRootOverflow = root.style.overflow;
    const prevOverscroll = root.style.overscrollBehavior;
    body.style.overflow = 'hidden';
    root.style.overflow = 'hidden';
    root.style.overscrollBehavior = 'none';
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
    };
    window.addEventListener('keydown', onKey);
    const inOverlay = (t: EventTarget | null) =>
      t instanceof Element && !!t.closest('.modal, .lb');
    const onWheel = (e: WheelEvent) => { if (!inOverlay(e.target)) e.preventDefault(); };
    const onTouch = (e: TouchEvent) => { if (!inOverlay(e.target)) e.preventDefault(); };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchmove', onTouch, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', onTouch);
      body.style.overflow = prevOverflow;
      root.style.overflow = prevRootOverflow;
      root.style.overscrollBehavior = prevOverscroll;
      lenis?.start();
      ScrollTrigger.refresh();
    };
  }, [open]);
}

export function useReveal<T extends HTMLElement>(opts?: { y?: number; stagger?: number; delay?: number }) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!items.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: opts?.y ?? 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          stagger: opts?.stagger ?? 0.09,
          delay: opts?.delay ?? 0,
          scrollTrigger: { trigger: el, start: 'top 82%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);
  return ref;
}

export function useParallax<T extends HTMLElement>(strength = 12) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: strength,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, [strength]);
  return ref;
}

export { gsap, ScrollTrigger };
