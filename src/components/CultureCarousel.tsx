import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { CULTURE_CAROUSEL_SLIDES } from '../data/rantauContent';
import type { ModalType } from './DemoActionModal';

const AUTO_INTERVAL_MS = 4800;

export function CultureCarousel({
  onOpenModal,
}: {
  onOpenModal: (type: ModalType, preselectedTicketId?: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = CULTURE_CAROUSEL_SLIDES.length;
  const activeSlide = CULTURE_CAROUSEL_SLIDES[index];

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + total) % total;
    setDirection(wrapped >= index ? 1 : -1);
    setIndex(wrapped);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  };

  // Continuously automated slide rotation (restarts cleanly on manual jump)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [index, total]);

  return (
    <div
      className="space-y-5"
      aria-roledescription="carousel"
      aria-label="Festival Rantau food, culture, and events showcase"
    >
      {/* Clean Header — No pause button, no corner arrow clutter */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-mono tracking-wider text-[#CCFF00]">
            FOOD, CULTURE &amp; LIVE EVENTS
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl text-white">
            Inside Festival Rantau
          </h3>
        </div>
        <span className="num-editorial text-sm font-bold text-[#CCFF00]">
          {index + 1} / {total}
        </span>
      </div>

      {/* Main Showcase Stage with 10% weird colour shot behind + Side Arrows */}
      <div className="relative">
        {/* 10% Electric Chartreuse backlight shot behind the showcase card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-3xl accent-backlight-dark"
        />

        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#121842]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Animated Photo Viewport */}
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[410px] overflow-hidden bg-[#0B1033]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeSlide.id}
                  custom={direction}
                  initial={{ opacity: 0, scale: 1.05, x: direction > 0 ? 28 : -28 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.98, x: direction > 0 ? -28 : 28 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1033]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#121842]/45" />
                </motion.div>
              </AnimatePresence>

              {/* Smooth automated slide progress bar */}
              <div className="absolute bottom-0 inset-x-0 h-[3px] bg-white/15 z-10">
                <motion.div
                  key={`progress-${activeSlide.id}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: 'linear' }}
                  className="h-full w-full bg-[#CCFF00] origin-left"
                />
              </div>
            </div>

            {/* Slide Editorial Narrative */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:pr-14 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#CCFF00]">
                    <span>{activeSlide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <Clock className="w-3 h-3" />
                      {activeSlide.timeWindow}
                    </span>
                  </div>

                  <h4 className="font-serif text-2xl sm:text-3xl text-white leading-snug">
                    {activeSlide.title}
                  </h4>

                  <p className="text-sm font-medium text-slate-200">
                    {activeSlide.subtitle}
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeSlide.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal('tickets', 'early-bird')}
                  className="px-4 py-2.5 text-xs font-semibold rounded-md bg-[#CCFF00] text-[#0B1033] hover:bg-[#bceb00] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Reserve festival pass
                </button>
                <span className="text-xs font-mono text-slate-400">
                  Auto-advancing gallery
                </span>
              </div>
            </div>
          </div>

          {/* Left & Right Side Navigation Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous showcase slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0B1033]/85 hover:bg-[#CCFF00] text-[#F5F6FA] hover:text-[#0B1033] border border-white/20 hover:border-[#CCFF00] backdrop-blur-md flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next showcase slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0B1033]/85 hover:bg-[#CCFF00] text-[#F5F6FA] hover:text-[#0B1033] border border-white/20 hover:border-[#CCFF00] backdrop-blur-md flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Clickable 5-Thumbnail Filmstrip Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {CULTURE_CAROUSEL_SLIDES.map((slide, idx) => {
          const active = idx === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-current={active ? 'true' : undefined}
              className={`group text-left rounded-lg overflow-hidden border transition-all cursor-pointer ${
                active
                  ? 'border-[#CCFF00] bg-[#161E52]'
                  : 'border-white/10 bg-[#121842]/75 hover:border-white/30'
              }`}
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={slide.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    active ? 'scale-105' : 'opacity-70 group-hover:opacity-100'
                  }`}
                />
              </div>
              <div className="p-2.5">
                <p
                  className={`text-[11px] flex items-center gap-1.5 ${
                    active ? 'text-[#CCFF00]' : 'text-slate-400'
                  }`}
                >
                  <span className="num-editorial font-bold">{idx + 1}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[10px] truncate">{slide.category}</span>
                </p>
                <p className="text-xs font-medium text-white truncate mt-0.5">
                  {slide.title.split(':')[0]}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
