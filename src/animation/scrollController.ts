import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll-linked reveals via GSAP ScrollTrigger, scoped with gsap.matchMedia.
 * When motion is off, everything is simply visible (CSS handles it) and no
 * triggers are created. Elements opt in with the `reveal` class.
 */
export function useScrollReveals(motionOn: boolean) {
  useGSAP(
    () => {
      if (!motionOn) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const els = gsap.utils.toArray<HTMLElement>('.reveal');
        els.forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 88%',
            once: true,
            onEnter: () => el.classList.add('revealed'),
          });
        });
        return () => {
          els.forEach((el) => el.classList.remove('revealed'));
        };
      });
      return () => mm.revert();
    },
    { dependencies: [motionOn] },
  );

  useEffect(() => {
    if (!motionOn) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('revealed'));
    }
  }, [motionOn]);
}
