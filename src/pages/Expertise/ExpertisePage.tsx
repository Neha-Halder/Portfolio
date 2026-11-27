import { useRef } from 'react';
import { CURRENTLY_EXPLORING, SKILL_CATEGORIES } from '../../data/skills';
import { PROFILE } from '../../data/profile';
import { usePageMeta } from '../../hooks/usePageMeta';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function ExpertisePage() {
  usePageMeta({
    title: `Expertise — ${PROFILE.name}`,
    description: `Programming languages, frontend/backend stack, databases, computer science fundamentals, and developer tools used by ${PROFILE.name}.`,
  });

  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !pageRef.current) return;

      gsap.from('.exp-hero', {
        y: 26,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.1,
        ease: MOTION.easeOutExpo,
      });

      const sections = pageRef.current.querySelectorAll('.skill-cat-block');
      sections.forEach((sec) => {
        gsap.from(sec.querySelectorAll('.skill-item-card'), {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: MOTION.easeOutExpo,
          scrollTrigger: {
            trigger: sec,
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: pageRef },
  );

  return (
    <div ref={pageRef}>
      {/* Section 01 — Expertise Hero */}
      <section className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="exp-hero editorial-label text-[#C2411C]">03 / Technical Expertise</p>
          <h1 className="exp-hero mt-4 max-w-4xl font-display text-4xl leading-[0.98] tracking-tight text-[#171C19] sm:text-6xl">
            TOOLS I USE TO TURN <span className="text-[#E65B32]">IDEAS INTO REALITY.</span>
          </h1>
<p className="exp-hero mt-5 max-w-2xl text-base leading-relaxed text-[#171C19]/75 sm:text-lg">
  Focused on practical fluency across languages, web development, databases, and core computer science fundamentals.
</p>

          {/* Category Jump Pills */}
          <div className="exp-hero mt-8 flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-full border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171C19] transition-colors hover:border-[#E65B32] hover:bg-[#E65B32]"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sections 02–07 — Skill Categories */}
      <div className="divide-y divide-[#171C19]/10 bg-[#FFFFFF]">
        {SKILL_CATEGORIES.map((category, catIdx) => (
          <section
            key={category.id}
            id={category.id}
            className="skill-cat-block py-16 sm:py-20"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <span className="editorial-label text-[#C2411C]">
                    Category {String(catIdx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-[#171C19] sm:text-3xl">
                    {category.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#171C19]/75">
                    {category.subtitle}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="skill-item-card flex flex-col justify-between rounded-2xl border border-[#171C19]/12 bg-[#F4F0E8]/60 p-5 transition-colors hover:border-[#171C19]/30 hover:bg-[#F4F0E8]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-heading text-lg font-bold text-[#171C19]">
                            {item.name}
                          </h3>
                          {item.levelLabel && (
                            <span className="rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#C2411C] border border-[#171C19]/10">
                              {item.levelLabel}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#171C19]/75">
                          {item.description}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-[#171C19]/10 pt-3 text-xs font-medium text-[#171C19]/70">
                        <span className="font-semibold text-[#171C19]">Usage:</span>{' '}
                        {item.practicalUsage}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Section 08 — Currently Exploring */}
      <section className="bg-[#171C19] py-20 text-[#F4F0E8] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="08 / Continuous Growth"
            title="Currently exploring & sharpening."
            dark
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {CURRENTLY_EXPLORING.map((item, idx) => (
              <div
                key={item.topic}
                className="rounded-2xl border border-[#F4F0E8]/12 bg-[#F4F0E8]/[0.04] p-6"
              >
                <span className="text-xs font-bold tracking-widest text-[#E65B32]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#F4F0E8]">
                  {item.topic}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D9D5CA]/80">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <EditorialButton to="/projects" variant="primary">
              See Skills Applied in Projects
            </EditorialButton>
            <EditorialButton
              to="/achievements"
              variant="outline"
              className="!border-[#F4F0E8]/30 !text-[#F4F0E8] hover:!bg-[#F4F0E8] hover:!text-[#171C19]"
            >
              Education, Hackathons &amp; Certs
            </EditorialButton>
          </div>
        </div>
      </section>
    </div>
  );
}

