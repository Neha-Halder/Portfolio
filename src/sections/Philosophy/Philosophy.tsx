import { useRef } from 'react';
import { PROFILE } from '../../data/profile';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      gsap.from('.philosophy-item', {
        y: 26,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.12,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="bg-[#171C19] py-20 text-[#F4F0E8] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="editorial-label text-[#E65B32]">{PROFILE.philosophy.eyebrow}</p>
        <h2 className="mt-4 max-w-4xl font-display text-3xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
          {PROFILE.philosophy.heading}
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROFILE.philosophy.points.map((point, index) => (
            <div
              key={point.title}
              className="philosophy-item rounded-2xl border border-[#F4F0E8]/12 bg-[#F4F0E8]/[0.04] p-7"
            >
              <span className="font-display text-2xl text-[#E65B32]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold text-[#F4F0E8]">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D9D5CA]/80">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

