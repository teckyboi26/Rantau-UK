import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export interface PageSegment {
  id: string;
  number: string;
  label: string;
}

export const PAGE_SEGMENTS: PageSegment[] = [
  { id: 'top', number: '00', label: 'Overview' },
  { id: 'about', number: '01', label: 'About' },
  { id: 'history', number: '02', label: 'History' },
  { id: 'vision', number: '03', label: 'Vision' },
  { id: 'committee', number: '04', label: 'Committee' },
  { id: 'festival', number: '05', label: 'Festival' },
  { id: 'join', number: '06', label: 'Join' },
];

export function PageSegmentIndicator() {
  const [activeId, setActiveId] = useState<string>('top');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateActiveSegment = () => {
      const scrollAnchor = window.scrollY + window.innerHeight * 0.35;
      let current = PAGE_SEGMENTS[0].id;
      for (const seg of PAGE_SEGMENTS) {
        const el = document.getElementById(seg.id);
        if (el && el.offsetTop <= scrollAnchor) {
          current = seg.id;
        }
      }
      setActiveId(current);
    };

    updateActiveSegment();
    window.addEventListener('scroll', updateActiveSegment, { passive: true });
    window.addEventListener('resize', updateActiveSegment);
    return () => {
      window.removeEventListener('scroll', updateActiveSegment);
      window.removeEventListener('resize', updateActiveSegment);
    };
  }, []);

  const activeSegment =
    PAGE_SEGMENTS.find((s) => s.id === activeId) ?? PAGE_SEGMENTS[0];
  const isDarkSection = activeId === 'festival';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 3px global reading progress hairline in 10% electric chartreuse */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#CCFF00] origin-left z-50 pointer-events-none"
      />

      {/* Desktop Right-Edge Page Segment Navigator */}
      <aside
        aria-label="Page section indicator"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1.5"
      >
        <div
          className={`px-3 py-3.5 rounded-xl border backdrop-blur-md transition-colors duration-200 ${
            isDarkSection
              ? 'bg-[#0B1033]/90 border-white/15 text-[#F5F6FA]'
              : 'bg-white/95 border-[#0B1033]/12 text-[#0B1033]'
          }`}
        >
          <div className="pb-2.5 mb-2.5 border-b border-current/12 text-right">
            <p className="text-[10px] font-mono uppercase tracking-widest opacity-60">
              Segment
            </p>
            <p className="text-xs font-mono font-medium tabular-nums mt-0.5">
              {activeSegment.number} · {activeSegment.label}
            </p>
          </div>

          <nav className="flex flex-col gap-1">
            {PAGE_SEGMENTS.map((seg) => {
              const isActive = seg.id === activeId;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => scrollToSection(seg.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group flex items-center justify-end gap-2.5 py-1 px-2 rounded text-right transition-colors cursor-pointer ${
                    isActive
                      ? isDarkSection
                        ? 'bg-[#CCFF00] text-[#0B1033] font-semibold'
                        : 'bg-[#CCFF00] text-[#0B1033] font-semibold'
                      : isDarkSection
                        ? 'text-slate-300/75 hover:text-white'
                        : 'text-[#434B6B] hover:text-[#0B1033]'
                  }`}
                >
                  <span className="text-[11px] whitespace-nowrap">{seg.label}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-all ${
                      isActive ? 'opacity-100' : 'opacity-45 group-hover:opacity-80'
                    }`}
                  >
                    {seg.number}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
