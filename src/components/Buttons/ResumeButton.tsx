import { useState } from 'react';
import { PROFILE } from '../../data/profile';
import { EditorialButton } from './EditorialButton';

interface ResumeButtonProps {
  variant?: 'primary' | 'dark' | 'outline';
  label?: string;
  className?: string;
}

/**
 * Shared Resume CTA used across Navbar, Hero, About, and Contact.
 * Downloads the PDF directly once `PROFILE.assets.resumeReady` is true,
 * and shows a clear setup hint beforehand instead of a broken 404 download.
 */
export function ResumeButton({
  variant = 'outline',
  label = 'Download Resume',
  className = '',
}: ResumeButtonProps) {
  const [notice, setNotice] = useState(false);

  if (PROFILE.assets.resumeReady) {
    return (
      <EditorialButton
        href={PROFILE.assets.resumeUrl}
        download="resume.pdf"
        variant={variant}
        icon="download"
        className={className}
      >
        {label}
      </EditorialButton>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <EditorialButton
        type="button"
        variant={variant}
        icon="download"
        className={className}
        onClick={() => {
          setNotice(true);
          window.setTimeout(() => setNotice(false), 4500);
        }}
      >
        {label}
      </EditorialButton>
      {notice && (
        <div
          role="status"
          className="absolute left-0 top-full z-50 mt-2 w-72 rounded-xl border border-[#171C19]/15 bg-[#FFFFFF] p-3 text-xs leading-relaxed text-[#171C19] shadow-lg"
        >
          <p className="font-semibold text-[#C2411C]">Resume PDF not added yet</p>
          <p className="mt-1 text-[#171C19]/80">
            Drop <code className="rounded bg-[#F4F0E8] px-1">Neha_Halder_Resume.pdf</code> into{' '}
            <code className="rounded bg-[#F4F0E8] px-1">public/resume/</code> and set{' '}
            <code className="rounded bg-[#F4F0E8] px-1">resumeReady: true</code> in{' '}
            <code className="rounded bg-[#F4F0E8] px-1">src/data/profile.ts</code>.
          </p>
        </div>
      )}
    </div>
  );
}

