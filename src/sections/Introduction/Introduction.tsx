import { useRef } from 'react';
import { PROFILE } from '../../data/profile';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { SmartImage } from '../../components/SmartImage/SmartImage';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      gsap.from('.intro-reveal', {
        y: 28,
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

      gsap.from('.intro-image', {
        x: 36,
        opacity: 0,
        duration: MOTION.durationSlow,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="home-intro"
      ref={sectionRef}
      className="border-b border-[#171C19]/10 bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-7">
          <div className="intro-reveal">
            <SectionHeading
              eyebrow={PROFILE.homeIntroduction.eyebrow}
              title={PROFILE.homeIntroduction.heading}
            />
          </div>

          <div className="mt-7 space-y-4">
            {PROFILE.homeIntroduction.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="intro-reveal text-base leading-relaxed text-[#171C19]/80 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="intro-reveal mt-8">
            <EditorialButton to="/about" variant="dark">
              Read More About Me
            </EditorialButton>
          </div>
        </div>

        <div className="intro-image lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#171C19]/12 bg-[#D9D5CA] p-3">
            <SmartImage
              sources={PROFILE.assets.aboutPortraitCandidates}
              alt={`${PROFILE.name} portrait and workspace`}
              loading="lazy"
              className="aspect-[4/4.5] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

