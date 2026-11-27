import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { PROFILE } from '../../data/profile';
import type { ProjectCategory } from '../../types/portfolio';
import { usePageMeta } from '../../hooks/usePageMeta';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { SmartImage } from '../../components/SmartImage/SmartImage';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

const FILTER_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full Stack',
  'AI / ML',
  'Web Development',
  'Software / Algorithms',
];

export function ProjectsPage() {
  usePageMeta({
    title: `Projects — ${PROFILE.name}`,
    description: `Explore software, web, and AI/ML project case studies by ${PROFILE.name}.`,
  });

  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const pageRef = useRef<HTMLDivElement>(null);

  const featuredSpotlight = PROJECTS[0];

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !pageRef.current) return;
      gsap.from('.projects-hero-stagger', {
        y: 24,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.08,
        ease: MOTION.easeOutExpo,
      });
    },
    { scope: pageRef },
  );

  useGSAP(
    () => {
      if (prefersReducedMotion() || !pageRef.current) return;
      gsap.fromTo(
        '.filtered-project-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: MOTION.easeOutSmooth,
        },
      );
    },
    { scope: pageRef, dependencies: [activeCategory] },
  );

  return (
    <div ref={pageRef}>
      {/* Section 01 — Projects Hero */}
      <section className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="projects-hero-stagger editorial-label text-[#C2411C]">04 / Projects</p>
          <h1 className="projects-hero-stagger mt-4 max-w-4xl font-display text-4xl leading-[0.98] tracking-tight text-[#171C19] sm:text-6xl">
            IDEAS THAT TURNED INTO <span className="text-[#E65B32]">WORKING PROJECTS.</span>
          </h1>
          <div className="projects-hero-stagger mt-6 flex flex-wrap items-center gap-6 text-sm text-[#171C19]/80">
            <p className="max-w-2xl text-base leading-relaxed sm:text-lg">
              End-to-end software and web applications structured with architecture notes, implementation details, and key outcomes.
            </p>
            <div className="rounded-xl border border-[#171C19]/12 bg-[#FFFFFF] px-5 py-3">
              <span className="font-display text-2xl text-[#171C19]">{PROJECTS.length}</span>
              <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-[#171C19]/65">
                Case Studies Listed
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 — Featured Editorial Spotlight */}
      {featuredSpotlight && (
        <section className="border-b border-[#171C19]/10 bg-[#FFFFFF] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <p className="editorial-label text-[#C2411C]">Featured Spotlight</p>
            <div className="mt-6 grid items-center gap-10 overflow-hidden rounded-3xl border border-[#171C19]/12 bg-[#F4F0E8] p-6 sm:p-10 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-[#171C19]/10 bg-[#D9D5CA] lg:col-span-6">
                <SmartImage
                  sources={[featuredSpotlight.thumbnail, featuredSpotlight.thumbnailFallback]}
                  alt={`${featuredSpotlight.title} spotlight`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#171C19] px-3 py-1 text-xs font-semibold text-[#F4F0E8]">
                    {featuredSpotlight.category}
                  </span>
                  <span className="rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#C2411C]">
                    {featuredSpotlight.status}
                  </span>
                </div>

                <h2 className="mt-4 font-heading text-3xl font-bold text-[#171C19] sm:text-4xl">
                  {featuredSpotlight.title}
                </h2>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#171C19]/80">
                  <p>
                    <strong className="text-[#171C19]">Problem:</strong>{' '}
                    {featuredSpotlight.problemStatement}
                  </p>
                  <p>
                    <strong className="text-[#171C19]">Solution:</strong>{' '}
                    {featuredSpotlight.proposedSolution}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featuredSpotlight.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#171C19]/10 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <EditorialButton to={`/projects/${featuredSpotlight.slug}`} variant="primary">
                    Read Full Case Study
                  </EditorialButton>

                  {featuredSpotlight.githubUrl && (
                    <EditorialButton
                      href={featuredSpotlight.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      variant="outline"
                      icon="external"
                    >
                      GitHub Repo
                    </EditorialButton>
                  )}

                  {featuredSpotlight.liveUrl && (
                    <a
                      href={featuredSpotlight.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2411C] hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 02 & 04 — Client-Side Filters + Project Grid */}
      <section className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <h2 className="font-heading text-2xl font-bold text-[#171C19] sm:text-3xl">
              All Projects
            </h2>

            {/* Filter Pills */}
            <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${isActive
                        ? 'bg-[#171C19] text-[#F4F0E8]'
                        : 'border border-[#171C19]/15 bg-[#FFFFFF] text-[#171C19] hover:border-[#171C19]'
                      }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, idx) => (
                <div key={project.slug} className="filtered-project-item flex">
                  <ProjectCard project={project} index={idx} />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] p-10 text-center">
              <p className="font-heading text-lg font-bold text-[#171C19]">
                No projects listed under &ldquo;{activeCategory}&rdquo; yet.
              </p>
              <p className="mt-2 text-sm text-[#171C19]/70">
                No projects match this filter yet—switch back to All to view everything.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#171C19] px-5 py-2.5 text-xs font-semibold text-[#F4F0E8]"
              >
                <span>Show All Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Section 06 — More Projects CTA */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="editorial-label text-[#C2411C]">More Code &amp; Experiments</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#171C19] sm:text-3xl">
              Explore repositories and ongoing work on GitHub.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <EditorialButton
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              variant="dark"
              icon="external"
            >
              <span className="inline-flex items-center gap-2">
                <Github className="h-4 w-4" />
                <span>Visit GitHub</span>
              </span>
            </EditorialButton>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#171C19]/20 px-6 py-3 text-sm font-semibold text-[#171C19] hover:border-[#171C19]"
            >
              Discuss a Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

