import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { SmartImage } from '../SmartImage/SmartImage';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const numLabel = String(index + 1).padStart(2, '0');

  return (
    <article className="project-card group flex flex-col overflow-hidden rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#171C19]/30 hover:shadow-[0_18px_40px_rgba(23,28,25,0.08)]">
      {/* Thumbnail */}
      <Link
        to={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#D9D5CA]"
        aria-label={`View case study for ${project.title}`}
      >
        <SmartImage
          sources={[project.thumbnail, project.thumbnailFallback]}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full bg-[#171C19] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F4F0E8]">
            {project.category}
          </span>
          <span className="rounded-full bg-[#F4F0E8]/95 px-3 py-1 text-[11px] font-semibold text-[#171C19]">
            {project.status}
          </span>
        </div>
        <span className="absolute bottom-3 right-4 font-display text-2xl text-[#F4F0E8]/80 drop-shadow">
          {numLabel}
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-heading text-xl font-bold tracking-tight text-[#171C19] sm:text-2xl">
            <Link to={`/projects/${project.slug}`} className="hover:text-[#C2411C] transition-colors">
              {project.title}
            </Link>
          </h3>
          <span className="shrink-0 text-xs font-semibold text-[#171C19]/50">{project.year}</span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#171C19]/75">
          {project.shortDescription}
        </p>

        {/* Tech Stack Pills */}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-[#F4F0E8] px-2.5 py-1 text-xs font-medium text-[#171C19]"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between border-t border-[#171C19]/10 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#171C19] transition-colors hover:text-[#C2411C]"
          >
            <span>Case Study</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#171C19]/75 hover:text-[#171C19]"
              >
                <Github className="h-4 w-4" />
                <span>Code</span>
              </a>
            ) : (
              <span className="text-[11px] font-medium text-[#171C19]/45">Repo link pending</span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demonstration`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C2411C] hover:underline"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

