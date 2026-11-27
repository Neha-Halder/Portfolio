import { useRef } from 'react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function SkillsPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      gsap.from('.skill-preview-card', {
        y: 26,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.08,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: '.skills-preview-grid',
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
      className="border-b border-[#171C19]/10 bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 / Technical Expertise"
            title="Practical tools & CS foundations."
            subtitle="Core languages, frameworks, and tools used across full-stack and AI/ML projects."
          />
          <EditorialButton to="/expertise" variant="outline" className="w-fit shrink-0">
            Explore Expertise
          </EditorialButton>
        </div>

        <div className="skills-preview-grid mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div
              key={category.id}
              className="skill-preview-card flex flex-col justify-between rounded-2xl border border-[#171C19]/12 bg-[#F4F0E8]/65 p-6 transition-colors hover:border-[#171C19]/30 hover:bg-[#F4F0E8]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-[#C2411C]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium text-[#171C19]/55">
                    {category.items.length} items
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-bold text-[#171C19]">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#171C19]/75">
                  {category.subtitle}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#171C19]/10 pt-4">
                {category.items.map((item) => (
                  <span
                    key={item.name}
                    className="rounded-md bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#171C19] border border-[#171C19]/10"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

