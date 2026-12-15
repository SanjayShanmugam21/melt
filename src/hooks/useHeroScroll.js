import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useHeroScroll() {
  const [heroStep, setHeroStep] = useState(1);
  const heroTrackRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const progressBarRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        '.hero-copy > *',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.2,
        },
      );

      gsap.fromTo(
        '.hero-stage-canvas',
        { opacity: 0, scale: 0.94 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.25,
          ease: 'power3.out',
          delay: 0.25,
        },
      );

      if (heroTrackRef.current) {
        ScrollTrigger.create({
          trigger: heroTrackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
            }
            const nextStep = Math.min(4, Math.floor(self.progress * 4) + 1);
            setHeroStep((prev) => (prev === nextStep ? prev : nextStep));
          },
        });

        const heroScrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroTrackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });

        heroScrollTl
          .to('.hero-copy', { y: -56, opacity: 0.14, ease: 'power1.inOut' }, 0)
          .to('.hero-sticker', { y: -48, rotation: 28, ease: 'none' }, 0)
          .to('.orbit-one', { rotation: 16, scale: 1.08, ease: 'none' }, 0)
          .to('.orbit-two', { rotation: 36, scale: 0.94, ease: 'none' }, 0);
      }

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          },
        );
      });
    });

    return () => context.revert();
  }, []);

  return { heroStep, heroTrackRef, scrollProgressRef, progressBarRef };
}
