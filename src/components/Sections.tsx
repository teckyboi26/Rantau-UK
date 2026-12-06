import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { GENERATED_IMAGES, RANTAU_CONTENT } from '../data/rantauContent';
import {
  CommitteeMonogram,
  RantauWauMark,
  SongketDivider,
} from './BrandMark';
import { RiversideMap, UKChaptersRealMap } from './RiversideMap';
import { CultureCarousel } from './CultureCarousel';
import type { ModalType } from './DemoActionModal';

interface SectionActionProps {
  onOpenModal: (type: ModalType, preselectedTicketId?: string) => void;
}

export function HeroSection({ onOpenModal }: SectionActionProps) {
  const { about } = RANTAU_CONTENT;
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="bg-[#F5F6FA] pt-8 pb-16 sm:pt-12 sm:pb-20 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Asymmetric 2-Column Editorial Hero with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#434B6B] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{about.fullName}</span>
                <span aria-hidden="true">·</span>
                <span className="italic">{about.fullNameMalay}</span>
              </p>

              <h1
                className="font-serif font-medium text-[#0B1033] tracking-tight leading-[1.06] mt-4"
                style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.75rem)' }}
              >
                {about.tagline}
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-[#434B6B] leading-relaxed max-w-prose">
                {about.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#0B1033]/10 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#festival"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#0B1033] text-[#F5F6FA] hover:bg-[#121842] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Festival Rantau tickets</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#CCFF00]" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenModal('join')}
                  className="inline-flex items-center px-5 py-3 text-sm font-semibold rounded-md bg-[#CCFF00] text-[#0B1033] border border-[#0B1033]/15 hover:bg-[#bceb00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Join Rantau UK — it&apos;s free
                </button>
              </div>

              <p className="text-xs text-[#434B6B] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Est. {about.founded}</span>
                <span aria-hidden="true">·</span>
                <span>{about.basedIn}</span>
                <span aria-hidden="true">·</span>
                <span>Next festival: 12–13 June 2027</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex relative">
            {/* 10% Weird Accent Colour (#CCFF00) shot behind the hero photograph */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-2xl accent-backlight-light"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -right-2.5 -bottom-2.5 w-full h-full rounded-xl bg-[#CCFF00] border border-[#0B1033]/15"
            />

            <div className="relative w-full rounded-xl overflow-hidden bg-[#0B1033] border border-[#0B1033]/15 min-h-[300px] sm:min-h-[380px] lg:h-full">
              <motion.img
                src={GENERATED_IMAGES.heroFestival}
                alt="Golden-hour view of a summer cultural festival meadow overlooking the River Thames in London"
                referrerPolicy="no-referrer"
                style={{ scale: heroImageScale, y: heroImageY }}
                className="w-full h-full object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1033]/88 via-[#0B1033]/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs font-mono tracking-wider text-[#CCFF00]">
                    Flagship Gathering
                  </p>
                  <p className="font-serif text-lg sm:text-xl mt-0.5">
                    Festival Rantau returns to Riverside Fields, June 2027
                  </p>
                </div>
                <span className="text-xs text-slate-200 font-mono">
                  London, UK (fictional venue)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 5-Column Key Facts Strip below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#0B1033]/12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {about.keyFacts.map((fact) => (
            <div key={fact.label} className="space-y-1.5">
              <p className="num-display text-4xl sm:text-5xl font-bold text-[#0B1033]">
                {fact.value}
              </p>
              <p className="text-xs sm:text-sm text-[#434B6B]">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection({ onOpenModal }: SectionActionProps) {
  const { about, testimonials } = RANTAU_CONTENT;
  const [selectedChapter, setSelectedChapter] = useState(about.chapters[0].name);
  const activeChapter =
    about.chapters.find((c) => c.name === selectedChapter) ?? about.chapters[0];

  return (
    <section id="about" className="py-20 bg-white border-t border-[#0B1033]/8">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono tracking-wider text-[#0B1033] font-semibold">
                About Rantau UK
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1033] leading-tight">
                What it means to be anak rantau in Britain
              </h2>
            </div>

            <p className="text-lg sm:text-xl font-serif text-[#0B1033] leading-relaxed">
              {about.nameMeaning}
            </p>

            <p className="text-base text-[#434B6B] leading-[1.75] max-w-prose first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-[#0B1033] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              {about.description}
            </p>

            {/* Interactive 7 Regional Chapters Explorer + Zero-API UK Atlas Map */}
            <div className="pt-6 border-t border-[#0B1033]/10 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-[#0B1033]">
                  7 Regional Chapters across the UK
                </h3>
                <span className="text-xs text-[#434B6B]">
                  Select a region or click any city pin on the UK map
                </span>
              </div>

              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="UK Regional Chapters"
              >
                {about.chapters.map((chapter) => {
                  const isActive = chapter.name === activeChapter.name;
                  return (
                    <button
                      key={chapter.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedChapter(chapter.name)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#0B1033] text-[#CCFF00]'
                          : 'bg-[#F5F6FA] text-[#434B6B] hover:text-[#0B1033] hover:bg-[#E9ECF3]'
                      }`}
                    >
                      {chapter.name}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl overflow-hidden border border-[#0B1033]/12 bg-[#F5F6FA]">
                <UKChaptersRealMap
                  selectedChapterName={selectedChapter}
                  onSelectChapter={setSelectedChapter}
                />
                <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#0B1033]/10">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#434B6B]">
                      <span className="font-semibold text-[#0B1033]">{activeChapter.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        <span className="num-editorial font-bold text-[#0B1033]">
                          {activeChapter.associations}
                        </span>{' '}
                        affiliated associations
                      </span>
                    </div>
                    <p className="text-sm text-[#0B1033]">{activeChapter.focus}</p>
                    <p className="text-xs text-[#434B6B]">
                      Key cities: {activeChapter.hubCities}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModal('join')}
                    className="px-4 py-2 text-xs font-semibold rounded-md bg-[#CCFF00] text-[#0B1033] border border-[#0B1033]/15 hover:bg-[#bceb00] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    Join chapter
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Margin Proof Column — Community Voices */}
          <div className="lg:col-span-5 space-y-6 lg:pt-10">
            <div className="p-6 sm:p-7 rounded-xl bg-[#F5F6FA] border border-[#0B1033]/10 space-y-6">
              <div className="flex items-center justify-between border-b border-[#0B1033]/10 pb-4">
                <h3 className="font-serif text-lg text-[#0B1033]">
                  Voices from the network
                </h3>
                <span className="text-xs font-mono text-[#434B6B]">Member stories</span>
              </div>

              <div className="space-y-6">
                {testimonials.map((item, idx) => (
                  <blockquote
                    key={item.name}
                    className={idx > 0 ? 'pt-6 border-t border-[#0B1033]/10' : ''}
                  >
                    <p className="font-serif italic text-base sm:text-lg text-[#0B1033] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="mt-4 flex items-center gap-3">
                      <CommitteeMonogram hometown={item.context} size="sm" />
                      <div className="text-xs text-[#434B6B] flex flex-wrap items-center gap-x-2">
                        <span className="font-semibold text-[#0B1033]">{item.name}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.context}</span>
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-2xl bg-[#CCFF00]/45 blur-lg opacity-50"
              />
              <div className="relative p-6 rounded-xl bg-[#0B1033] text-[#F5F6FA] space-y-2.5 border border-[#0B1033]">
                <p className="text-xs font-mono text-[#CCFF00]">Community Welfare Helpline</p>
                <p className="font-serif text-xl">Need a friendly voice in a tough week?</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Our volunteer rota supports Malaysian students and families across every UK time zone and term.
                </p>
                <p className="pt-2 text-xs font-mono text-slate-200">
                  {RANTAU_CONTENT.contact.helpline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HistorySection() {
  const { history } = RANTAU_CONTENT;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const milestones = history.milestones;
  const activeMilestone = milestones[activeIndex] ?? milestones[0];
  const progressPercent = ((activeIndex + 1) / milestones.length) * 100;

  const selectYearIndex = (idx: number, scrollToStage = false) => {
    const safeIdx = (idx + milestones.length) % milestones.length;
    setActiveIndex(safeIdx);
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  // Smooth automated timeline cycling (resets cleanly when user clicks a year or side arrow)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % milestones.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeIndex, milestones.length]);

  return (
    <section id="history" className="py-20 bg-[#F5F6FA] songket-subtle-grid overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Clean Section Title */}
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-mono tracking-wider text-[#0B1033] font-semibold">
            Our History
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1033] leading-tight">
            {history.intro}
          </h2>
          <p className="text-base text-[#434B6B] leading-relaxed">
            Explore 28 years of volunteer-built milestones—from our 1998 Bloomsbury kitchen table
            to 42 UK associations today.
          </p>
        </div>

        {/* Interactive Year Selector Rail + Timeline Progress Bar */}
        <div className="space-y-3">
          <div
            className="grid grid-cols-4 sm:grid-cols-8 gap-2"
            role="tablist"
            aria-label="Rantau UK history years"
          >
            {milestones.map((m, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={m.year}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectYearIndex(idx)}
                  className={`py-2.5 px-2 rounded-lg text-center transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#0B1033] text-[#CCFF00] border-[#0B1033] shadow-sm'
                      : 'bg-white text-[#434B6B] border-[#0B1033]/12 hover:border-[#0B1033]/40 hover:text-[#0B1033]'
                  }`}
                >
                  <span className="block num-editorial text-sm font-bold">
                    {m.year}
                  </span>
                  <span
                    className={`block text-[10px] truncate mt-0.5 ${
                      isActive ? 'text-slate-200' : 'text-[#434B6B]/80'
                    }`}
                  >
                    {m.era}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="h-1 w-full bg-[#0B1033]/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full w-full bg-[#0B1033] origin-left"
              initial={false}
              animate={{ scaleX: progressPercent / 100 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Featured Active Milestone Spotlight Stage with Unique Documentary Photography + Side Arrows */}
        <div ref={stageRef} className="relative">
          {/* 10% weird accent shot cleanly from behind */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-3xl accent-backlight-light"
          />

          <div className="relative rounded-2xl overflow-hidden bg-white border border-[#0B1033]/15 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.year}
                initial={{ opacity: 0, scale: 0.985, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.015, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] bg-[#0B1033] overflow-hidden">
                  <img
                    src={activeMilestone.image}
                    alt={activeMilestone.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1033]/88 via-[#0B1033]/35 to-transparent p-4 sm:p-5">
                    <p className="text-xs font-mono text-[#CCFF00]">
                      {activeMilestone.photoCaption}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 lg:pr-16 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4 border-b border-[#0B1033]/10 pb-3">
                      <span className="num-display text-5xl sm:text-6xl font-bold text-[#0B1033]">
                        {activeMilestone.year}
                      </span>
                      <span className="text-xs font-mono tracking-wider text-[#0B1033] bg-[#CCFF00] px-2 py-0.5 rounded-sm font-semibold">
                        {activeMilestone.era}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B1033] leading-snug">
                      {activeMilestone.title}
                    </h3>

                    <p className="text-base text-[#434B6B] leading-relaxed">
                      {activeMilestone.body}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#0B1033]/10 flex items-center justify-between text-xs text-[#434B6B]">
                    <span className="font-mono tabular-nums">
                      {activeMilestone.year} archive
                    </span>
                    <button
                      type="button"
                      onClick={() => selectYearIndex(activeIndex + 1)}
                      className="font-semibold text-[#0B1033] hover:underline transition-colors cursor-pointer"
                    >
                      Continue to {milestones[(activeIndex + 1) % milestones.length].year} →
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Side Arrows on Left & Right Edges */}
            <button
              type="button"
              onClick={() => selectYearIndex(activeIndex - 1)}
              aria-label="Previous history milestone"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0B1033]/85 hover:bg-[#CCFF00] text-[#F5F6FA] hover:text-[#0B1033] border border-white/20 hover:border-[#0B1033] backdrop-blur-md flex items-center justify-center transition-all duration-150 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => selectYearIndex(activeIndex + 1)}
              aria-label="Next history milestone"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0B1033]/85 hover:bg-[#CCFF00] text-[#F5F6FA] hover:text-[#0B1033] border border-white/20 hover:border-[#0B1033] backdrop-blur-md flex items-center justify-center transition-all duration-150 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Complete 8-Milestone Visual Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((milestone, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={milestone.year}
                type="button"
                onClick={() => selectYearIndex(idx, true)}
                className={`group text-left rounded-xl overflow-hidden transition-all duration-150 cursor-pointer border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#0B1033] text-white border-[#0B1033] ring-2 ring-[#CCFF00]'
                    : 'bg-white text-[#0B1033] border-[#0B1033]/10 hover:border-[#0B1033]/35'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1033] relative">
                  <img
                    src={milestone.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      isSelected ? 'scale-105' : 'group-hover:scale-105 opacity-90'
                    }`}
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-sm num-editorial text-xs font-bold ${
                      isSelected
                        ? 'bg-[#CCFF00] text-[#0B1033]'
                        : 'bg-[#0B1033]/85 text-[#F5F6FA]'
                    }`}
                  >
                    {milestone.year}
                  </span>
                </div>

                <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4
                      className={`font-serif text-base font-medium leading-snug ${
                        isSelected ? 'text-white' : 'text-[#0B1033]'
                      }`}
                    >
                      {milestone.title}
                    </h4>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed line-clamp-3 ${
                        isSelected ? 'text-slate-200' : 'text-[#434B6B]'
                      }`}
                    >
                      {milestone.body}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function VisionMissionSection() {
  const { visionMission } = RANTAU_CONTENT;

  return (
    <section id="vision" className="py-20 bg-white border-y border-[#0B1033]/8 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          {/* Subtle 10% backlight behind Vision broadsheet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 inset-y-4 accent-backlight-light opacity-55"
          />
          <div className="relative space-y-6">
            <p className="text-xs font-mono tracking-wider text-[#0B1033] font-semibold">
              Vision, Mission &amp; Values
            </p>
            <SongketDivider />
            <div className="space-y-3 py-2">
              <p className="text-xs font-medium text-[#434B6B]">Our Vision</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-[#0B1033] leading-[1.2]">
                &ldquo;{visionMission.vision}&rdquo;
              </h2>
            </div>
            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-[#434B6B]">Our Mission</p>
              <p className="text-base sm:text-lg text-[#434B6B] leading-relaxed max-w-2xl mx-auto">
                {visionMission.mission}
              </p>
            </div>
            <SongketDivider />
          </div>
        </div>

        {/* 4 Commitments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visionMission.commitments.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-xl bg-[#F5F6FA] border border-[#0B1033]/10 space-y-3"
            >
              <span className="inline-block num-editorial text-sm font-extrabold text-[#0B1033] bg-[#CCFF00] px-2.5 py-0.5 rounded-sm">
                {item.index}
              </span>
              <h3 className="font-serif text-2xl text-[#0B1033]">{item.title}</h3>
              <p className="text-sm text-[#434B6B] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        {/* 3 Core Malay Values */}
        <div className="pt-6 border-t border-[#0B1033]/10">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <h3 className="font-serif text-2xl text-[#0B1033]">
              Three words that guide everything we do
            </h3>
            <span className="text-xs text-[#434B6B]">
              Shared principles across all 42 member associations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visionMission.values.map((val) => (
              <div
                key={val.name}
                className="p-6 rounded-xl border border-[#0B1033]/12 bg-white space-y-2"
              >
                <p className="text-xs text-[#434B6B]">{val.originNote}</p>
                <h4 className="font-serif text-2xl font-medium text-[#0B1033]">
                  {val.name}
                </h4>
                <p className="text-sm text-[#434B6B] leading-relaxed">{val.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CommitteeSection() {
  const { committee } = RANTAU_CONTENT;
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const filters = ['All', 'London & South', 'Midlands & North', 'Scotland & Wales'];

  const visibleMembers =
    regionFilter === 'All'
      ? committee.members
      : committee.members.filter((m) => m.regionGroup === regionFilter);

  return (
    <section id="committee" className="py-20 bg-[#F5F6FA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#0B1033] font-semibold">
              National Committee
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1033]">
              Run entirely by volunteers across Britain
            </h2>
            <p className="text-base text-[#434B6B]">{committee.intro}</p>
          </div>

          {/* Interactive Region Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#0B1033]/10 rounded-lg self-start lg:self-end"
            role="tablist"
            aria-label="Filter committee by UK base"
          >
            {filters.map((filter) => {
              const active = regionFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegionFilter(filter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0B1033] text-[#CCFF00]'
                      : 'text-[#434B6B] hover:text-[#0B1033]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleMembers.map((member) => (
            <article
              key={member.name}
              className="p-6 rounded-xl bg-white border border-[#0B1033]/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <CommitteeMonogram
                    initials={member.initials}
                    seed={member.patternSeed}
                    hometown={member.hometown}
                  />
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-medium text-[#0B1033] leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#434B6B] mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-xs font-mono text-[#434B6B] border-y border-[#0B1033]/8 py-2">
                  {member.hometown} → {member.ukBase}
                </p>

                <p className="text-sm text-[#434B6B] leading-relaxed">{member.bio}</p>
              </div>

              <p className="font-serif italic text-sm text-[#0B1033] pt-3 border-t border-[#0B1033]/8">
                &ldquo;{member.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FestivalSection({ onOpenModal }: SectionActionProps) {
  const { flagshipEvent } = RANTAU_CONTENT;
  const [selectedDay, setSelectedDay] = useState<'saturday' | 'sunday'>('saturday');
  const activeProgramme =
    flagshipEvent.programme.find((p) => p.id === selectedDay) ??
    flagshipEvent.programme[0];

  return (
    <section
      id="festival"
      className="py-20 sm:py-24 bg-[#0B1033] text-[#F5F6FA] songket-dark-grid overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Clean Top Festival Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-mono tracking-wider text-[#CCFF00]">
              Flagship Event
            </p>
            <h2
              className="font-serif font-medium text-white leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              {flagshipEvent.name}
            </h2>
            <p className="font-serif italic text-xl text-[#CCFF00]">
              {flagshipEvent.tagline}
            </p>
            <p className="text-base text-slate-200 leading-relaxed max-w-2xl tracking-[0.01em]">
              {flagshipEvent.description}
            </p>
          </div>

          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-2xl accent-backlight-dark"
            />
            <div className="relative p-6 rounded-xl bg-[#121842] border border-white/15 space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#CCFF00] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">{flagshipEvent.dateDisplay}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{flagshipEvent.hours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#CCFF00] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">{flagshipEvent.venue}</p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Everyone is welcome, Malaysian or not
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('tickets', 'early-bird')}
                  className="px-4 py-2.5 text-xs font-semibold rounded-md bg-[#CCFF00] text-[#0B1033] hover:bg-[#bceb00] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Get early-bird tickets
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('volunteer')}
                  className="px-4 py-2.5 text-xs font-semibold rounded-md border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Volunteer at the festival
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('stall')}
                  className="px-4 py-2.5 text-xs font-semibold rounded-md border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Apply for a stall
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Last Year 2026 Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-7 border-y border-white/12">
          {flagshipEvent.lastYear.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <p className="num-display text-5xl sm:text-6xl font-bold text-[#CCFF00]">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Automated Food, Culture & Events Carousel (Side Arrows, No Pause Button) */}
        <CultureCarousel onOpenModal={onOpenModal} />

        {/* Programme Schedule + Ticket Pricing Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Sat / Sun Programme */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-xl bg-[#121842] border border-white/15 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl text-white">Festival Programme</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  All sessions listed in UK time (BST)
                </p>
              </div>
              <div
                className="flex items-center gap-1 p-1 bg-[#0B1033] rounded-lg border border-white/10"
                role="tablist"
                aria-label="Festival day schedule"
              >
                {flagshipEvent.programme.map((day) => {
                  const active = day.id === selectedDay;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedDay(day.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#CCFF00] text-[#0B1033]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {day.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <ol className="divide-y divide-white/10">
              {activeProgramme.items.map((slot) => (
                <li
                  key={`${activeProgramme.id}-${slot.time}`}
                  className="py-4 first:pt-1 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-3 flex items-center gap-2 num-time text-sm font-medium text-[#CCFF00]">
                    <Clock className="w-3.5 h-3.5 shrink-0 opacity-85" />
                    <span>{slot.time}</span>
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-sm sm:text-base font-medium text-white">
                      {slot.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{slot.zone}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Ticket Passes */}
          <div
            id="tickets"
            className="lg:col-span-5 p-6 sm:p-7 rounded-xl bg-white text-[#0B1033] space-y-6"
          >
            <div>
              <p className="text-xs font-mono tracking-wider text-[#0B1033] inline-block bg-[#CCFF00] px-2 py-0.5 rounded-sm font-semibold">
                Passes &amp; Admission
              </p>
              <h3 className="font-serif text-2xl text-[#0B1033] mt-2">
                Festival Rantau 2027 Tickets
              </h3>
              <p className="text-xs text-[#434B6B] mt-1">
                Every pound raised goes back into our community welfare fund and regional chapters.
              </p>
            </div>

            <div className="divide-y divide-[#0B1033]/10">
              {flagshipEvent.tickets.map((tier) => (
                <div
                  key={tier.id}
                  className="py-4 first:pt-1 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0B1033]">{tier.type}</p>
                    <p className="text-xs text-[#434B6B] mt-0.5">{tier.note}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="num-editorial text-xl font-bold text-[#0B1033]">
                      {tier.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenModal('tickets', tier.id)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-md bg-[#F5F6FA] hover:bg-[#0B1033] text-[#0B1033] hover:text-[#CCFF00] border border-[#0B1033]/15 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenModal('tickets', 'early-bird')}
                className="w-full py-3 px-4 text-sm font-semibold rounded-md bg-[#CCFF00] text-[#0B1033] border border-[#0B1033]/15 hover:bg-[#bceb00] transition-colors cursor-pointer"
              >
                Get early-bird tickets
              </button>
              <p className="text-xs text-center text-[#434B6B]">
                Demo checkout only — no payment or personal details are collected.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Zero-API Cartographic Site Map of Riverside Fields */}
        <RiversideMap />
      </div>
    </section>
  );
}

export function GetInvolvedAndFooter({
  onOpenModal,
  onSocialDemoClick,
}: SectionActionProps & { onSocialDemoClick: (platform: string, handle: string) => void }) {
  const { getInvolved, contact, footerText, demoNotice } = RANTAU_CONTENT;

  const mapCardToModal = (id: string): ModalType => {
    if (id === 'volunteer') return 'volunteer';
    if (id === 'affiliate') return 'affiliate';
    if (id === 'partner') return 'partner';
    return 'join';
  };

  return (
    <>
      {/* Get Involved Section */}
      <section id="join" className="py-20 bg-[#F5F6FA] border-b border-[#0B1033]/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-mono tracking-wider text-[#0B1033] font-semibold">
              Get Involved
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1033]">
              Everyone with a connection to Malaysia is welcome
            </h2>
            <p className="text-base text-[#434B6B]">
              Whether you arrived in Britain last week or thirty years ago, there is a place for
              you in the network.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {getInvolved.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-xl bg-white border border-[#0B1033]/10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl text-[#0B1033]">{item.title}</h3>
                  <p className="text-sm text-[#434B6B] leading-relaxed">{item.body}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal(mapCardToModal(item.id))}
                  className="inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#F5F6FA] hover:bg-[#0B1033] text-[#0B1033] hover:text-[#CCFF00] border border-[#0B1033]/15 transition-colors cursor-pointer"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Institutional Footer */}
      <footer className="bg-[#0B1033] text-[#F5F6FA] pt-14 pb-10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand & Identity */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <RantauWauMark variant="light" className="w-7 h-7 shrink-0" />
                <span className="font-serif text-xl font-semibold">Rantau UK</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Malaysian Diaspora Network UK · Rangkaian Anak Rantau Malaysia UK. Connecting
                Malaysians across 7 regional chapters since 1998.
              </p>
              <p className="text-xs font-mono text-[#CCFF00]">{demoNotice}</p>
            </div>

            {/* Sample Contact Details */}
            <div className="md:col-span-4 space-y-3 text-sm">
              <h3 className="font-serif text-base text-white">Contact (Sample)</h3>
              <ul className="space-y-2.5 text-slate-300 text-xs sm:text-sm">
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#CCFF00] shrink-0" />
                  <span>{contact.email}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#CCFF00] shrink-0" />
                  <span>Festival: {contact.festivalEmail}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#CCFF00] shrink-0" />
                  <span>{contact.helpline}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                  <span>{contact.address}</span>
                </li>
              </ul>
            </div>

            {/* Social Handles (strictly href="#" per brief) */}
            <div className="md:col-span-3 space-y-3 text-sm">
              <h3 className="font-serif text-base text-white">Community Channels</h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {contact.social.map((soc) => (
                  <li key={soc.platform}>
                    <a
                      href={soc.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onSocialDemoClick(soc.platform, soc.handle);
                      }}
                      className="text-slate-300 hover:text-[#CCFF00] transition-colors inline-flex items-center gap-2"
                    >
                      <span className="text-slate-400">{soc.platform}:</span>
                      <span>{soc.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>{footerText}</p>
            <p className="text-[#CCFF00] shrink-0">{demoNotice}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
