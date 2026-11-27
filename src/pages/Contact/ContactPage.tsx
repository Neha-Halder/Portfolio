import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, AlertCircle } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { usePageMeta } from '../../hooks/usePageMeta';
import { ResumeButton } from '../../components/Buttons/ResumeButton';
import { EditorialButton } from '../../components/Buttons/EditorialButton';
import { gsap, MOTION, prefersReducedMotion, useGSAP } from '../../animations/gsapSetup';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  usePageMeta({
    title: `Contact — ${PROFILE.name}`,
    description: `Connect with ${PROFILE.name} for software engineering internships, project collaborations, and technical discussions.`,
  });

  const pageRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const hasEndpoint =
    Boolean(PROFILE.contact.formspreeEndpoint) || Boolean(PROFILE.contact.web3formsAccessKey);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !pageRef.current) return;
      gsap.from('.contact-reveal', {
        y: 24,
        opacity: 0,
        duration: MOTION.durationBase,
        stagger: 0.08,
        ease: MOTION.easeOutExpo,
      });
    },
    { scope: pageRef },
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Spam protection honeypot
    if (form.honeypot.trim() !== '') {
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in all required fields before sending.');
      return;
    }

    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (!hasEndpoint) {
      setStatus('error');
      setFeedback(
        'Form delivery endpoint is not configured yet in src/data/profile.ts. Use the direct email button below or add your Formspree/Web3Forms key.',
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      if (PROFILE.contact.formspreeEndpoint) {
        const res = await fetch(PROFILE.contact.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            subject: form.subject,
            message: form.message,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else if (PROFILE.contact.web3formsAccessKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: PROFILE.contact.web3formsAccessKey,
            name: form.name,
            email: form.email,
            subject: form.subject,
            message: form.message,
          }),
        });
        const data = (await res.json()) as { success?: boolean };
        if (!res.ok || !data.success) throw new Error('Submission failed');
      }

      setStatus('success');
      setFeedback('Thank you! Your message has been sent successfully.');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback('Something went wrong while sending. Please email me directly instead.');
    }
  };

  return (
    <div ref={pageRef}>
      {/* Section 01 — Contact Hero */}
      <section className="border-b border-[#171C19]/10 bg-[#F4F0E8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="contact-reveal editorial-label text-[#C2411C]">06 / Contact</p>
          <h1 className="contact-reveal mt-4 max-w-4xl font-display text-4xl leading-[0.98] tracking-tight text-[#171C19] sm:text-6xl">
            HAVE AN IDEA? <span className="text-[#E65B32]">LET&apos;S CONNECT.</span>
          </h1>
          <p className="contact-reveal mt-5 max-w-2xl text-base leading-relaxed text-[#171C19]/75 sm:text-lg">
            Reach out regarding software engineering internships, hackathon collaborations, or
            technical conversations.
          </p>
        </div>
      </section>

      {/* Sections 02–05 — Info, Availability, Resume & Form */}
      <section className="bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          {/* Left Column: Direct Info + Availability + Resume */}
          <div className="space-y-8 lg:col-span-5">
            <div className="contact-reveal rounded-2xl border border-[#171C19]/12 bg-[#F4F0E8] p-7">
              <p className="editorial-label text-[#C2411C]">Direct Channels</p>
              <div className="mt-5 space-y-3">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="group flex items-center justify-between rounded-xl border border-[#171C19]/10 bg-[#FFFFFF] px-4 py-3.5 text-sm font-medium transition-colors hover:border-[#E65B32]"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#C2411C]" />
                    <span>{PROFILE.contact.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#171C19]/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#171C19]/10 bg-[#FFFFFF] px-4 py-3.5 text-sm font-medium transition-colors hover:border-[#E65B32]"
                >
                  <span className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-[#C2411C]" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#171C19]/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#171C19]/10 bg-[#FFFFFF] px-4 py-3.5 text-sm font-medium transition-colors hover:border-[#E65B32]"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[#C2411C]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#171C19]/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="contact-reveal rounded-2xl border border-[#171C19]/12 bg-[#171C19] p-7 text-[#F4F0E8]">
              <p className="editorial-label text-[#E65B32]">Availability</p>
              <div className="mt-4 space-y-3">
                {PROFILE.availability.details.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-[#F4F0E8]/10 pb-3 last:border-none last:pb-0"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D9D5CA]/65">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F4F0E8]">{item.status}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume CTA */}
            <div id="resume" className="contact-reveal rounded-2xl border border-[#171C19]/12 bg-[#F4F0E8] p-7">
              <p className="editorial-label text-[#C2411C]">Resume</p>
              <h2 className="mt-2 font-heading text-xl font-bold text-[#171C19]">
                Download a copy of my resume
              </h2>
              <div className="mt-5">
                <ResumeButton variant="primary" />
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#171C19]/12 bg-[#F4F0E8] p-7 sm:p-10"
            >
              <p className="editorial-label text-[#C2411C]">Send a Message</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#171C19] sm:text-3xl">
                Direct Inquiry Form
              </h2>

              {!hasEndpoint && (
                <div className="mt-4 rounded-xl border border-[#E65B32]/40 bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#171C19]/80">
                  <strong className="text-[#C2411C]">Setup required for live form delivery:</strong>{' '}
                  Add your Formspree endpoint or Web3Forms key in{' '}
                  <code className="rounded bg-[#F4F0E8] px-1">src/data/profile.ts</code>. Until
                  then, you can also reach out directly via{' '}
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="font-semibold text-[#C2411C] underline"
                  >
                    {PROFILE.contact.email}
                  </a>
                  .
                </div>
              )}

              {/* Honeypot field hidden from human visitors */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#171C19]">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171C19] placeholder:text-[#171C19]/40 focus:border-[#E65B32] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#171C19]">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171C19] placeholder:text-[#171C19]/40 focus:border-[#E65B32] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-[#171C19]">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship inquiry, project collaboration, etc."
                  className="mt-2 w-full rounded-xl border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171C19] placeholder:text-[#171C19]/40 focus:border-[#E65B32] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#171C19]">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, project, or conversation..."
                  className="mt-2 w-full resize-y rounded-xl border border-[#171C19]/15 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171C19] placeholder:text-[#171C19]/40 focus:border-[#E65B32] focus:outline-none"
                />
              </div>

              {status !== 'idle' && feedback && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                    status === 'success'
                      ? 'border-emerald-700/20 bg-emerald-50 text-emerald-900'
                      : 'border-[#E65B32]/40 bg-[#FFFFFF] text-[#C2411C]'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <EditorialButton
                  type="submit"
                  variant="primary"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </EditorialButton>

                <a
                  href={`mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}`}
                  className="text-xs font-semibold text-[#171C19]/75 underline-offset-4 hover:text-[#171C19] hover:underline"
                >
                  Or open in default mail app
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

