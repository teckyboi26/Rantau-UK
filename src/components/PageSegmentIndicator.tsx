import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export interface PageSegment {
  id: string;
  label: string;
}

export const PAGE_SEGMENTS: PageSegment[] = [
  { id: 'top', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'history', label: 'History' },
  { id: 'vision', label: 'Vision' },
  { id: 'committee', label: 'Committee' },
  { id: 'festival', label: 'Festival' },
  { id: 'join', label: 'Join' },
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

      {/* Desktop Right-Edge Page Navigator (clean labels only, no numbers) */}
      <aside
        aria-label="Page section navigation"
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
            <p className="text-[11px] font-medium tracking-wide">
              {activeSegment.label}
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
                  className={`group flex items-center justify-end gap-2.5 py-1 px-2.5 rounded text-right transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#CCFF00] text-[#0B1033] font-semibold'
                      : isDarkSection
                        ? 'text-slate-300/75 hover:text-white'
                        : 'text-[#434B6B] hover:text-[#0B1033]'
                  }`}
                >
                  <span className="text-[11px] whitespace-nowrap">{seg.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 rounded-full transition-all ${
                      isActive
                        ? 'w-3 bg-[#0B1033]'
                        : isDarkSection
                          ? 'w-1.5 bg-white/35 group-hover:bg-white/75'
                          : 'w-1.5 bg-[#0B1033]/25 group-hover:bg-[#0B1033]/65'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
