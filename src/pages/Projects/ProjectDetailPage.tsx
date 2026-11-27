import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { PROFILE } from '../../data/profile';
import { usePageMeta } from '../../hooks/usePageMeta';
import { SmartImage } from '../../components/SmartImage/SmartImage';
import { EditorialButton } from '../../components/Buttons/EditorialButton';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((item) => item.slug === slug);

  usePageMeta({
    title: project ? `${project.title} — Case Study | ${PROFILE.name}` : `Project Not Found | ${PROFILE.name}`,
    description: project ? project.shortDescription : 'Project case study not found.',
  });

  if (!project) {
    return (
      <section className="bg-[#F4F0E8] py-24">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="editorial-label text-[#C2411C]">404 / Case Study</p>
          <h1 className="mt-4 font-display text-4xl text-[#171C19]">Project not found.</h1>
          <p className="mt-4 text-base text-[#171C19]/75">
            The requested project slug does not match an entry in <code>src/data/projects.ts</code>.
          </p>
          <div className="mt-8 flex justify-center">
            <EditorialButton to="/projects" variant="dark">
              Back to All Projects
            </EditorialButton>
          </div>
        </div>
      </section>
    );
  }

  return (
    <article className="bg-[#F4F0E8] pb-24 pt-12 sm:pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#171C19]/75 transition-colors hover:text-[#C2411C]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-[#171C19]/12 pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#171C19] px-3 py-1 text-xs font-semibold text-[#F4F0E8]">
              {project.category}
            </span>
            <span className="rounded-full bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#C2411C]">
              {project.status}
            </span>
            <span className="text-xs font-semibold text-[#171C19]/55">{project.year}</span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[0.98] tracking-tight text-[#171C19] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#171C19]/80 sm:text-lg">
            {project.overview}
          </p>

          {/* 14 & 15 — Repository & Live Demo */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {project.githubUrl ? (
              <EditorialButton
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                variant="dark"
                icon="external"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </span>
              </EditorialButton>
            ) : (
              <span className="rounded-full border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#171C19]/65">
                GitHub URL pending in src/data/projects.ts
              </span>
            )}

            {project.liveUrl ? (
              <EditorialButton
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                icon="external"
              >
                <span className="inline-flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demonstration</span>
                </span>
              </EditorialButton>
            ) : (
              <span className="rounded-full border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#171C19]/65">
                Live Demo URL optional / pending
              </span>
            )}
          </div>
        </header>

        {/* Hero Visual */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#171C19]/12 bg-[#FFFFFF] p-3">
          <SmartImage
            sources={[project.thumbnail, project.thumbnailFallback]}
            alt={`${project.title} main preview`}
            className="aspect-[16/9] w-full rounded-2xl object-cover"
          />
        </div>

        {/* Structured Case Study Sections (1–13) */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Left Sticky Metadata & Tech Stack */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] p-6 lg:sticky lg:top-24">
              <p className="editorial-label text-[#C2411C]">06 / Technology Stack</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-[#171C19]/10 bg-[#F4F0E8] px-3 py-1 text-xs font-semibold text-[#171C19]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#171C19]/10 pt-5">
                <p className="editorial-label text-[#C2411C]">Team Context</p>
                <p className="mt-2 text-sm leading-relaxed text-[#171C19]/75">
                  {project.teamContext}
                </p>
              </div>
            </div>
          </aside>

          {/* Right Detailed Walkthrough */}
          <div className="space-y-8 lg:col-span-8">
            <CaseSection number="02" title="Problem Statement">
              <p>{project.problemStatement}</p>
            </CaseSection>

            <CaseSection number="03" title="Motivation">
              <p>{project.motivation}</p>
            </CaseSection>

            <CaseSection number="04" title="Proposed Solution">
              <p>{project.proposedSolution}</p>
            </CaseSection>

            <CaseSection number="05" title="System Architecture">
              <ul className="list-disc space-y-2 pl-5">
                {project.systemArchitecture.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection number="07" title="Key Features">
              <ul className="list-disc space-y-2 pl-5">
                {project.keyFeatures.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection number="08" title="My Personal Contribution" highlight>
              <ul className="list-disc space-y-2 pl-5">
                {project.personalContribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection number="09" title="Algorithms & Technical Implementation">
              <ul className="list-disc space-y-2 pl-5">
                {project.technicalImplementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>

            <div className="grid gap-6 md:grid-cols-2">
              <CaseSection number="10" title="Challenges Faced">
                <ul className="list-disc space-y-2 pl-5">
                  {project.challengesFaced.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseSection>

              <CaseSection number="11" title="Solutions Implemented">
                <ul className="list-disc space-y-2 pl-5">
                  {project.challengeSolutions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseSection>
            </div>

            <CaseSection number="12" title="Screenshots">
              <div className="grid gap-4">
                {project.screenshots.map((shot, idx) => (
                  <figure
                    key={idx}
                    className="overflow-hidden rounded-xl border border-[#171C19]/10 bg-[#F4F0E8] p-3"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-lg object-cover"
                    />
                    <figcaption className="mt-2 text-xs text-[#171C19]/70">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </CaseSection>

            <CaseSection number="13" title="Future Improvements">
              <ul className="list-disc space-y-2 pl-5">
                {project.futureImprovements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CaseSection>
          </div>
        </div>
      </div>
    </article>
  );
}

function CaseSection({
  number,
  title,
  highlight = false,
  children,
}: {
  number: string;
  title: string;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`rounded-2xl border p-6 sm:p-8 ${
        highlight
          ? 'border-[#E65B32]/40 bg-[#FFFFFF] shadow-[0_10px_30px_rgba(230,91,50,0.08)]'
          : 'border-[#171C19]/12 bg-[#FFFFFF]'
      }`}
    >
      <p className="editorial-label text-[#C2411C]">Section {number}</p>
      <h2 className="mt-2 font-heading text-2xl font-bold text-[#171C19]">{title}</h2>
      <div className="mt-4 text-sm leading-relaxed text-[#171C19]/80 sm:text-base">{children}</div>
    </section>
  );
}

