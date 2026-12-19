import { loadGsap } from './gsap';

export async function initDesktopSmoothScroll(): Promise<() => void> {
  if (typeof window === 'undefined') return () => {};
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isCoarse || isReduced) return () => {};

  let cancelled = false;
  let destroyFn: (() => void) | null = null;

  const boot = async () => {
    if (cancelled) return;
    const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
      import('lenis'),
      loadGsap(),
    ]);
    if (cancelled) return;

    const lenis = new Lenis({ lerp: 0.18 });
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    destroyFn = () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  };

  let timerId: ReturnType<typeof setTimeout> | null = null;
  let idleId = 0;
  if (typeof window.requestIdleCallback === 'function') {
    idleId = window.requestIdleCallback(() => void boot(), { timeout: 300 });
  } else {
    timerId = setTimeout(() => void boot(), 120);
  }

  return () => {
    cancelled = true;
    if (idleId && typeof window.cancelIdleCallback === 'function') {
      window.cancelIdleCallback(idleId);
    }
    if (timerId !== null) clearTimeout(timerId);
    destroyFn?.();
  };
}
