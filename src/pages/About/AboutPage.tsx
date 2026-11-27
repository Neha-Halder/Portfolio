import { useRef } from 'react';
import { PROFILE } from '../../data/profile';
import { usePageMeta } from '../../hooks/usePageMeta';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SmartImage } from '../../components/SmartImage/SmartImage';
import { ResumeButton } from '../../components/Buttons/ResumeButton';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function AboutPage() {
  usePageMeta({
    title: `About — ${PROFILE.name}`,
    description: `Learn about ${PROFILE.name}'s computer science background, developer story, engineering mindset, and interests.`,
  });

  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !pageRef.current) return;

      gsap.from('.about-hero-reveal', {
        y: 26,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.1,
        ease: MOTION.easeOutExpo,
      });

      gsap.from('.what-card', {
        y: 28,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.1,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: '.what-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: pageRef },
  );

  return (
    <div ref={pageRef}>
      {/* Section 01 — Page Hero */}
      <section className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <p className="about-hero-reveal editorial-label text-[#C2411C]">02 / About</p>
            <h1 className="about-hero-reveal mt-4 font-display text-4xl leading-[0.98] tracking-tight text-[#171C19] sm:text-6xl">
              {PROFILE.about.heroHeading}
            </h1>
            <p className="about-hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#171C19]/80 sm:text-lg">
              {PROFILE.about.heroSubheading}
            </p>
            <div className="about-hero-reveal mt-8 flex flex-wrap gap-4">
              <ResumeButton variant="primary" />
              <EditorialButton to="/projects" variant="outline">
                See Projects
              </EditorialButton>
            </div>
          </div>

          <div className="about-hero-reveal lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] p-3">
              <SmartImage
                sources={PROFILE.assets.aboutPortraitCandidates}
                alt={`${PROFILE.name} portrait`}
                className="aspect-[4/4.6] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 — My Story */}
      <section className="border-b border-[#171C19]/10 bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Narrative" title={PROFILE.about.storyHeading} />
          </div>
          <div className="space-y-5 lg:col-span-8">
            {PROFILE.about.storyParagraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-[#171C19]/80 sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03 — What I Do */}
      <section className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Focus Areas"
            title="What I do & how I contribute."
            subtitle="Core engineering disciplines I practice across academic work, personal builds, and hackathons."
          />

          <div className="what-grid mt-12 grid gap-6 md:grid-cols-2">
            {PROFILE.about.whatIDo.map((item, idx) => (
              <div
                key={item.title}
                className="what-card flex flex-col justify-between rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] p-7"
              >
                <div>
                  <span className="font-display text-2xl text-[#E65B32]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-[#171C19]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#171C19]/75 sm:text-base">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#171C19]/10 pt-4">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-[#F4F0E8] px-2.5 py-1 text-xs font-medium text-[#171C19]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04 & 05 — My Approach + Personal Interests */}
      <section className="border-b border-[#171C19]/10 bg-[#FFFFFF] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Engineering Habits" title="My approach to building." />
            <ul className="mt-8 space-y-4">
              {PROFILE.about.approach.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 rounded-xl border border-[#171C19]/10 bg-[#F4F0E8]/60 p-4"
                >
                  <span className="mt-0.5 font-heading text-sm font-bold text-[#C2411C]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm leading-relaxed text-[#171C19]/85 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#171C19]/12 bg-[#171C19] p-8 text-[#F4F0E8]">
              <p className="editorial-label text-[#E65B32]">Beyond Coursework</p>
              <h3 className="mt-3 font-heading text-2xl font-bold">Personal Interests</h3>
              <ul className="mt-6 space-y-3">
                {PROFILE.about.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-center gap-3 border-b border-[#F4F0E8]/10 pb-3 text-sm text-[#D9D5CA]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E65B32]" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06 — Resume CTA */}
      <section className="bg-[#F4F0E8] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="editorial-label text-[#C2411C]">Resume &amp; Next Step</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#171C19] sm:text-3xl">
              Want the concise version?
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <ResumeButton variant="primary" />
            <EditorialButton to="/contact" variant="dark">
              Get In Touch
            </EditorialButton>
          </div>
        </div>
      </section>
    </div>
  );
}

