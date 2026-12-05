import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ScrollScenePortalProps {
  imageSrc: string;
  imageAlt: string;
  kicker: string;
  headline: string;
  subline: string;
  stampLabel: string;
  theme?: 'vintage' | 'twilight';
}

/**
 * Scroll-driven cinematic zoom portal with 10% Electric Chartreuse backlight
 * shot directly behind the portal frame against deep #0B1033 navy.
 */
export function ScrollScenePortal({
  imageSrc,
  imageAlt,
  kicker,
  headline,
  subline,
  stampLabel,
}: ScrollScenePortalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const frameScale = useTransform(scrollYProgress, [0.08, 0.48, 0.88], [0.88, 1, 1.04]);
  const imageScale = useTransform(scrollYProgress, [0.05, 0.55, 0.95], [1.14, 1.02, 1.0]);
  const contentY = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [32, 0, -24]);
  const contentOpacity = useTransform(scrollYProgress, [0.1, 0.32, 0.78, 0.95], [0.25, 1, 1, 0.35]);
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.35, 0.95, 0.4]);

  return (
    <div ref={containerRef} className="relative h-[125vh] bg-[#0B1033] overflow-x-clip">
      <div className="sticky top-16 h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden px-4 sm:px-8 py-6">
        {/* 10% Weird Accent Colour (#CCFF00) shot directly at the back of the scene frame */}
        <motion.div
          style={{ opacity: glowOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 accent-backlight-dark"
        />

        <motion.div
          style={{ scale: frameScale }}
          className="relative w-full max-w-[1200px] h-full max-h-[640px] rounded-2xl overflow-hidden border border-[#CCFF00]/30 shadow-2xl will-change-transform"
        >
          {/* Zooming Scene Backdrop */}
          <motion.img
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            style={{ scale: imageScale }}
            className="w-full h-full object-cover will-change-transform"
          />

          {/* Measured editorial contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1033]/92 via-[#0B1033]/35 to-[#0B1033]/45" />

          {/* Top Postmark / Chapter Stamp */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between gap-4 text-xs font-mono text-white/90">
            <span className="tracking-widest text-[#CCFF00]">{kicker}</span>
            <span className="hidden sm:inline border border-[#CCFF00]/40 px-2.5 py-1 rounded-sm tracking-wider text-[#F5F6FA]">
              {stampLabel}
            </span>
          </div>

          {/* Lower-Left Editorial Scene Title */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="absolute bottom-8 sm:bottom-12 inset-x-6 sm:inset-x-10 max-w-2xl space-y-3 will-change-transform"
          >
            <h2
              className="font-serif font-medium text-white leading-[1.08]"
              style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3.25rem)' }}
            >
              {headline}
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              {subline}
            </p>
            <p className="pt-2 text-xs font-mono text-[#CCFF00] tracking-wide">
              Keep scrolling to enter the next chapter ↓
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
