import { useRef } from 'react';
import { Award, BookOpen, ExternalLink, GraduationCap, ShieldCheck, Trophy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, HACKATHONS } from '../../data/achievements';
import { PROFILE } from '../../data/profile';
import { usePageMeta } from '../../hooks/usePageMeta';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function AchievementsPage() {
  usePageMeta({
    title: `Education, Hackathons & Certifications — ${PROFILE.name}`,
    description: `Education (CGPA ${EDUCATION.cgpa}), Hackathons (SIH College Finalist, ISRO Hackathon, Arduino Hackathon), and Certifications of ${PROFILE.name}.`,
  });

  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !pageRef.current) return;

      gsap.from('.ach-hero', {
        y: 26,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.1,
        ease: MOTION.easeOutExpo,
      });

      gsap.from('.edu-reveal', {
        y: 24,
        opacity: 0,
        duration: MOTION.durationBase,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: '#education',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.hack-card', {
        y: 30,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.12,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: '.hack-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.cert-card', {
        y: 28,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.12,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: '.cert-grid',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: pageRef },
  );

  return (
    <div ref={pageRef}>
      {/* Page Hero */}
      <section className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="ach-hero editorial-label text-[#C2411C]">
            05 / Education, Hackathons &amp; Certifications
          </p>
          <h1 className="ach-hero mt-4 max-w-4xl font-display text-4xl leading-[0.98] tracking-tight text-[#171C19] sm:text-6xl">
            CREDENTIALS, HACKATHONS &amp; <span className="text-[#E65B32]">ACADEMICS.</span>
          </h1>
          <p className="ach-hero mt-5 max-w-2xl text-base leading-relaxed text-[#171C19]/75 sm:text-lg">
  Academic standing, hackathon sprints, and verified certifications.
</p>

          {/* Section Jump Links */}
          <div className="ach-hero mt-8 flex flex-wrap gap-2.5">
            <a
              href="#education"
              className="rounded-full border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171C19] transition-colors hover:border-[#E65B32] hover:bg-[#E65B32]"
            >
              01 / Education
            </a>
            <a
              href="#hackathons"
              className="rounded-full border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171C19] transition-colors hover:border-[#E65B32] hover:bg-[#E65B32]"
            >
              02 / Hackathons
            </a>
            <a
              href="#certifications"
              className="rounded-full border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#171C19] transition-colors hover:border-[#E65B32] hover:bg-[#E65B32]"
            >
              03 / Certifications
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 01 — EDUCATION (Short + CGPA 9.37) */}
      <section id="education" className="border-b border-[#171C19]/10 bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="01 / Education"
            title="Academic Foundation"
            subtitle="Concise overview of degree, department, and current academic standing."
          />

          <div className="edu-reveal mt-10 grid items-stretch gap-6 rounded-3xl border border-[#171C19]/12 bg-[#F4F0E8] p-7 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#C2411C]">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4" />
                    <span>{EDUCATION.degree}</span>
                  </span>
                  <span className="text-[#171C19]/35">&bull;</span>
                  <span className="text-[#171C19]/75">{EDUCATION.duration}</span>
                </div>

                <h3 className="mt-3 font-heading text-2xl font-bold text-[#171C19] sm:text-3xl">
                  {EDUCATION.degree} in {EDUCATION.department}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#171C19]/75 sm:text-base">
                  {EDUCATION.university} &middot; {EDUCATION.location}
                </p>
              </div>

              <div className="mt-6 border-t border-[#171C19]/10 pt-5">
                <p className="editorial-label text-[#171C19]/60">Core Coursework</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-[#171C19]/10 bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#171C19]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-center rounded-2xl bg-[#171C19] p-7 text-[#F4F0E8] lg:col-span-4 lg:items-center lg:text-center">
              <p className="editorial-label text-[#E65B32]">Current CGPA</p>
              <p className="mt-2 font-display text-5xl tracking-tight text-[#F4F0E8] sm:text-6xl">
                {EDUCATION.cgpa}
              </p>
              <p className="mt-2 text-xs font-medium text-[#D9D5CA]/80">Out of 10.0 Scale</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — HACKATHONS */}
      <section id="hackathons" className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="02 / Hackathons"
            title="Competitive Builds & Sprints"
            subtitle="Rapid prototyping across national and hardware-software hackathons."
          />

          <div className="hack-grid mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HACKATHONS.map((hack, idx) => {
              const isFinalist = hack.result.toLowerCase().includes('finalist');
              return (
                <article
                  key={hack.id}
                  className={`hack-card group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(23,28,25,0.08)] ${
                    isFinalist
                      ? 'border-[#E65B32]/50 bg-[#FFFFFF] shadow-[0_12px_30px_rgba(230,91,50,0.08)]'
                      : 'border-[#171C19]/12 bg-[#FFFFFF]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-2xl text-[#E65B32]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          isFinalist
                            ? 'bg-[#E65B32] text-[#171C19]'
                            : 'bg-[#F4F0E8] text-[#171C19]'
                        }`}
                      >
                        {isFinalist ? (
                          <Trophy className="h-3.5 w-3.5" />
                        ) : (
                          <Award className="h-3.5 w-3.5 text-[#C2411C]" />
                        )}
                        <span>{hack.result}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-2xl font-bold text-[#171C19]">
                      {hack.event}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#171C19]/55">
                      {hack.date} &middot; {hack.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#171C19]/80">
                      {hack.project}
                    </p>

                    {hack.techStack && hack.techStack.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {hack.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md bg-[#F4F0E8] px-2.5 py-1 text-xs font-medium text-[#171C19]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {hack.certificateUrl && (
                    <div className="mt-6 border-t border-[#171C19]/10 pt-4">
                      <a
                        href={hack.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2411C] hover:underline"
                      >
                        <span>View Proof / Repo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — CERTIFICATIONS */}
      <section id="certifications" className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="03 / Certifications"
              title="Courses & Verified Credentials"
              subtitle="Completed courses and verified technical credentials."
            />
            <EditorialButton to="/projects" variant="dark" className="w-fit shrink-0">
              Explore Projects
            </EditorialButton>
          </div>

          <div className="cert-grid mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <article
                key={cert.id}
                className="cert-card group flex flex-col justify-between rounded-2xl border border-[#171C19]/12 bg-[#F4F0E8]/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#171C19]/30 hover:bg-[#F4F0E8]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2411C]">
                      <BookOpen className="h-4 w-4" />
                      <span>Cert {String(idx + 1).padStart(2, '0')}</span>
                    </span>
                    <span className="rounded-full border border-[#171C19]/10 bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#171C19]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-[#171C19]">
                    {cert.name}
                  </h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#171C19]/75">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#E65B32]" />
                    <span>{cert.issuer}</span>
                  </p>

                  {cert.skills && cert.skills.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-[#171C19]/10 bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#171C19]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#171C19]/10 pt-4 text-xs">
                  <span className="font-mono text-[#171C19]/55">
                    {cert.credentialId ?? 'Credential'}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#C2411C] hover:underline"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

