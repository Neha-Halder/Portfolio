import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { PROFILE } from '../../data/profile';
import { usePageMeta } from '../../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: `Page Not Found — ${PROFILE.name}`,
    description: 'The page you requested could not be found.',
  });

  return (
    <section className="bg-[#F4F0E8] py-28">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="editorial-label text-[#C2411C]">404 / Route Not Found</p>
        <h1 className="mt-4 font-display text-5xl tracking-tight text-[#171C19] sm:text-7xl">
          OFF THE MAP.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#171C19]/75 sm:text-lg">
          That route doesn&apos;t exist in the portfolio. Jump back home or explore the project
          case studies.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <EditorialButton to="/" variant="primary">
            Back to Home
          </EditorialButton>
          <EditorialButton to="/projects" variant="outline">
            Explore Projects
          </EditorialButton>
        </div>
      </div>
    </section>
  );
}

