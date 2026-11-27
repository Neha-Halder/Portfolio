import { useRef } from 'react';
import { PROFILE } from '../../data/profile';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      const counters = sectionRef.current.querySelectorAll<HTMLElement>('.stat-number');
      counters.forEach((el) => {
        const target = Number(el.dataset.target ?? 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: MOTION.easeOutExpo,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
        });
      });

      gsap.from('.stat-card', {
        y: 22,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.1,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Quick Statistics"
      className="border-b border-[#171C19]/10 bg-[#D9D5CA]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <p className="editorial-label text-[#C2411C]">02 / Verified Snapshot</p>
          <p className="text-xs text-[#171C19]/65">
            Update metrics in <code className="rounded bg-[#F4F0E8] px-1.5 py-0.5"></code>
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.id}
              className="stat-card rounded-2xl border border-[#171C19]/10 bg-[#F4F0E8] p-6"
            >
              <div className="flex items-baseline gap-1 font-display text-4xl text-[#171C19] sm:text-5xl">
                <span className="stat-number" data-target={stat.value}>
                  {stat.value}
                </span>
                {stat.suffix && <span className="text-[#E65B32]">{stat.suffix}</span>}
              </div>
              <p className="mt-3 font-heading text-sm font-bold uppercase tracking-wider text-[#171C19]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#171C19]/65">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

