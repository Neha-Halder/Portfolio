import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#171C19]/10 bg-[#171C19] text-[#F4F0E8]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E65B32] font-heading text-sm font-bold text-[#171C19]">
                {PROFILE.monogram}
              </span>
              <div>
                <p className="font-heading text-xl font-bold tracking-tight">{PROFILE.name}</p>
                <p className="text-xs uppercase tracking-widest text-[#D9D5CA]/75">
                  {PROFILE.roleTitle}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#D9D5CA]/80">
              {PROFILE.footer.shortBio}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#F4F0E8]/15 px-3.5 py-1.5 text-xs text-[#F4F0E8]/85">
              <span className="h-2 w-2 rounded-full bg-[#E65B32]" />
              <span>{PROFILE.availability.statusLabel}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="editorial-label text-[#E65B32]">Navigation</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-6 lg:grid-cols-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 text-sm text-[#F4F0E8]/80 transition-colors hover:text-[#E65B32]"
                  >
                    <span className="text-[11px] font-semibold text-[#D9D5CA]/50">{item.number}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-4">
            <p className="editorial-label text-[#E65B32]">Connect</p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="group flex items-center justify-between rounded-xl border border-[#F4F0E8]/12 px-4 py-3 text-sm transition-colors hover:border-[#E65B32] hover:bg-[#F4F0E8]/5"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#E65B32]" />
                  <span>{PROFILE.contact.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#D9D5CA]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#F4F0E8]/12 px-4 py-3 text-sm transition-colors hover:border-[#E65B32] hover:bg-[#F4F0E8]/5"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#E65B32]" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9D5CA]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#F4F0E8]/12 px-4 py-3 text-sm transition-colors hover:border-[#E65B32] hover:bg-[#F4F0E8]/5"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#E65B32]" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D9D5CA]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F4F0E8]/12 pt-6 text-xs text-[#D9D5CA]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {PROFILE.footer.copyrightYear} {PROFILE.name}. All rights reserved.
          </p>
          <p>Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}

