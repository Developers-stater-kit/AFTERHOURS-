export type GsapCore = typeof import('gsap').gsap;

export type GsapBundle = {
  gsap: GsapCore;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
};

let cachedCore: Promise<GsapCore> | null = null;
let cachedBundle: Promise<GsapBundle> | null = null;
let bundleResolved: GsapBundle | null = null;

export function loadGsapCore(): Promise<GsapCore> {
  if (!cachedCore) {
    cachedCore = import('gsap').then((mod) => mod.gsap || mod.default);
  }
  return cachedCore;
}

export function loadGsap(): Promise<GsapBundle> {
  if (!cachedBundle) {
    cachedBundle = Promise.all([loadGsapCore(), import('gsap/ScrollTrigger')]).then(
      ([gsapInstance, stMod]) => {
        const ScrollTrigger = stMod.ScrollTrigger;
        gsapInstance.registerPlugin(ScrollTrigger);
        const bundle = { gsap: gsapInstance, ScrollTrigger };
        bundleResolved = bundle;
        return bundle;
      }
    );
  }
  return cachedBundle;
}

export function refreshScrollTriggerIfLoaded(): void {
  bundleResolved?.ScrollTrigger.refresh();
}
