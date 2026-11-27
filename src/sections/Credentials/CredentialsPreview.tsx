import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, GraduationCap, Trophy } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, HACKATHONS } from '../../data/achievements';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

export function CredentialsPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !sectionRef.current) return;

      gsap.from('.cred-preview-card', {
        y: 28,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.12,
        ease: MOTION.easeOutExpo,
        scrollTrigger: {
          trigger: '.cred-preview-grid',
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Education, Hackathons and Certifications Preview"
      className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="05 / Credentials"
            title="Education, hackathons & certifications."
           subtitle="Academic standing, hackathon builds, and verified coursework."
          />
          <EditorialButton to="/achievements" variant="dark" className="w-fit shrink-0">
            Explore Credentials
          </EditorialButton>
        </div>

        <div className="cred-preview-grid mt-12 grid gap-6 lg:grid-cols-3">
          {/* Card 01: Education + CGPA */}
          <div className="cred-preview-card flex flex-col justify-between rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] p-6 transition-colors hover:border-[#171C19]/30">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2411C]">
                  <GraduationCap className="h-4 w-4" />
                  <span>01 / Education</span>
                </span>
                <span className="rounded-full bg-[#171C19] px-3 py-1 text-xs font-bold text-[#F4F0E8]">
                  CGPA {EDUCATION.cgpa}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-xl font-bold text-[#171C19]">
                {EDUCATION.degree} in {EDUCATION.department}
              </h3>
              <p className="mt-1 text-sm text-[#171C19]/75">{EDUCATION.university}</p>
              <p className="mt-1 text-xs font-medium text-[#171C19]/55">
                {EDUCATION.duration} &middot; {EDUCATION.location}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {EDUCATION.coursework.slice(0, 4).map((course) => (
                  <span
                    key={course}
                    className="rounded-md bg-[#F4F0E8] px-2.5 py-1 text-xs font-medium text-[#171C19]"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/achievements#education"
              className="mt-6 inline-flex items-center gap-2 border-t border-[#171C19]/10 pt-4 text-sm font-semibold text-[#171C19] transition-colors hover:text-[#C2411C]"
            >
              <span>View Education</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 02: Hackathons */}
          <div className="cred-preview-card flex flex-col justify-between rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] p-6 transition-colors hover:border-[#171C19]/30">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2411C]">
                  <Trophy className="h-4 w-4" />
                  <span>02 / Hackathons</span>
                </span>
                <span className="text-xs font-medium text-[#171C19]/55">
                  {HACKATHONS.length} events
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {HACKATHONS.slice(0, 3).map((hack) => {
                  const isFinalist = hack.result.toLowerCase().includes('finalist');
                  return (
                    <li
                      key={hack.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F0E8]/75 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-heading text-sm font-bold text-[#171C19]">
                          {hack.event}
                        </p>
                        <p className="text-xs text-[#171C19]/65">{hack.date}</p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isFinalist
                            ? 'bg-[#E65B32] text-[#171C19]'
                            : 'bg-[#FFFFFF] text-[#171C19]'
                        }`}
                      >
                        {!isFinalist && <Award className="h-3 w-3 text-[#C2411C]" />}
                        <span>{hack.result}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <Link
              to="/achievements#hackathons"
              className="mt-6 inline-flex items-center gap-2 border-t border-[#171C19]/10 pt-4 text-sm font-semibold text-[#171C19] transition-colors hover:text-[#C2411C]"
            >
              <span>View All Hackathons</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Card 03: Certifications */}
          <div className="cred-preview-card flex flex-col justify-between rounded-2xl border border-[#171C19]/12 bg-[#FFFFFF] p-6 transition-colors hover:border-[#171C19]/30">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C2411C]">
                  <BookOpen className="h-4 w-4" />
                  <span>03 / Certifications</span>
                </span>
                <span className="text-xs font-medium text-[#171C19]/55">
                  {CERTIFICATIONS.length} listed
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {CERTIFICATIONS.slice(0, 3).map((cert) => (
                  <li
                    key={cert.id}
                    className="rounded-xl bg-[#F4F0E8]/75 px-3.5 py-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-heading text-sm font-bold leading-snug text-[#171C19]">
                        {cert.name}
                      </p>
                      <span className="shrink-0 text-[11px] font-semibold text-[#C2411C]">
                        {cert.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#171C19]/65">{cert.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/achievements#certifications"
              className="mt-6 inline-flex items-center gap-2 border-t border-[#171C19]/10 pt-4 text-sm font-semibold text-[#171C19] transition-colors hover:text-[#C2411C]"
            >
              <span>View Certifications</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

