import { usePageMeta } from '../../hooks/usePageMeta';
import { Hero } from '../../sections/Hero/Hero';
import { Introduction } from '../../sections/Introduction/Introduction';
import { Stats } from '../../sections/Stats/Stats';
import { FeaturedProjects } from '../../sections/FeaturedProjects/FeaturedProjects';
import { SkillsPreview } from '../../sections/Skills/SkillsPreview';
import { CredentialsPreview } from '../../sections/Credentials/CredentialsPreview';
import { Philosophy } from '../../sections/Philosophy/Philosophy';
import { ContactCTA } from '../../sections/CTA/ContactCTA';

export function HomePage() {
  usePageMeta({
    title: 'Neha Halder — Software Developer & CS Undergraduate',
    description:
      'Editorial developer portfolio of Neha Halder showcasing projects, technical expertise, engineering journey, and contact details.',
  });

  return (
    <>
      <Hero />
      <Introduction />
      <Stats />
      <FeaturedProjects />
      <SkillsPreview />
      <CredentialsPreview />
      <Philosophy />
      <ContactCTA />
    </>
  );
}

