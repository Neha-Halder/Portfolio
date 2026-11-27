import { useRef } from 'react';
import { PROJECTS } from '../../data/projects';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      gsap.from('.featured-card-wrap', {
        y: 36,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.14,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: '.featured-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 / Featured Projects"
            title="Selected builds & system concepts."
           subtitle="Selected projects covering problem framing, system architecture, and implementation."
          />
          <EditorialButton to="/projects" variant="dark" className="w-fit shrink-0">
            View All Projects
          </EditorialButton>
        </div>

        <div className="featured-grid mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <div key={project.slug} className="featured-card-wrap flex">
              <ProjectCard project={project} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

