import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RantauWauMark } from './BrandMark';
import { RANTAU_CONTENT } from '../data/rantauContent';
import type { ModalType } from './DemoActionModal';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'History', href: '#history' },
  { label: 'Vision', href: '#vision' },
  { label: 'Committee', href: '#committee' },
  { label: 'Festival', href: '#festival' },
] as const;

export function Navbar({ onOpenModal }: { onOpenModal: (type: ModalType) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Non-sticky mandatory demo notice strip */}
      <div className="bg-[#0B1033] text-[#F5F6FA] border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium tracking-wide text-[#CCFF00]">
            {RANTAU_CONTENT.demoNotice}
          </span>
          <span className="text-slate-300 hidden sm:inline">
            WEB &apos;26 hackathon brief · All people, figures, venues &amp; contacts are invented
          </span>
        </div>
      </div>

      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#F5F6FA]/95 backdrop-blur-md border-b border-[#0B1033]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand mark + wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[#0B1033] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1033] rounded-sm"
          >
            <RantauWauMark className="w-7 h-7 shrink-0" />
            <span className="font-serif text-xl font-semibold tracking-tight">
              Rantau UK
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#434B6B]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-[#0B1033] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-[#0B1033] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1033] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('tickets')}
              className="px-4 py-2.5 text-sm font-semibold text-[#0B1033] bg-[#CCFF00] hover:bg-[#bceb00] active:scale-[0.99] border border-[#0B1033]/15 rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1033]"
            >
              Get Tickets
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2.5 rounded-md text-[#0B1033] hover:bg-[#0B1033]/5 transition-colors cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#0B1033]/10 bg-[#F5F6FA] px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base font-medium text-[#0B1033] hover:bg-[#0B1033]/5 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
