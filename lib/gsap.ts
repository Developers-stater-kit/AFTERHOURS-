export type GsapBundle = {
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
};

let cachedBundle: Promise<GsapBundle> | null = null;

export function loadGsap(): Promise<GsapBundle> {
  if (!cachedBundle) {
    cachedBundle = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([gsapMod, stMod]) => {
      const gsapInstance = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsapInstance.registerPlugin(ScrollTrigger);
      return { gsap: gsapInstance, ScrollTrigger };
    });
  }
  return cachedBundle;
}
