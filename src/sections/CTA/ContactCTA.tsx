import { useRef } from 'react';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { ResumeButton } from '../../components/Buttons/ResumeButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;
      gsap.from('.cta-reveal', {
        y: 28,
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
    <section ref={sectionRef} className="bg-[#F4F0E8] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-[#171C19]/15 bg-[#FFFFFF] p-8 sm:p-12 lg:p-16">
          <p className="cta-reveal editorial-label text-[#C2411C]">06 / Next Step</p>
          <h2 className="cta-reveal mt-4 max-w-4xl font-display text-3xl leading-[1.03] tracking-tight text-[#171C19] sm:text-5xl lg:text-6xl">
            LET&apos;S BUILD SOMETHING <span className="text-[#E65B32]">MEANINGFUL.</span>
          </h2>
          <p className="cta-reveal mt-5 max-w-2xl text-base leading-relaxed text-[#171C19]/75 sm:text-lg">
            Looking for a dedicated software engineering intern, hackathon collaborator, or someone
            excited to build thoughtful web products? Let&apos;s connect and talk about what we can
            create together.
          </p>

          <div className="cta-reveal mt-8 flex flex-wrap items-center gap-4">
            <EditorialButton to="/contact" variant="primary">
              Get In Touch
            </EditorialButton>
            <ResumeButton variant="outline" label="Download Resume" />
          </div>
        </div>
      </div>
    </section>
  );
}

