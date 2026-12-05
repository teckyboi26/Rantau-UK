import { useState } from 'react';
import { Navbar } from './components/Navbar';
import {
  AboutSection,
  CommitteeSection,
  FestivalSection,
  GetInvolvedAndFooter,
  HeroSection,
  HistorySection,
  VisionMissionSection,
} from './components/Sections';
import { DemoActionModal, type ModalType } from './components/DemoActionModal';
import { ScrollScenePortal } from './components/ScrollScenePortal';
import { PageSegmentIndicator } from './components/PageSegmentIndicator';
import { GENERATED_IMAGES } from './data/rantauContent';

export default function App() {
  const [modalType, setModalType] = useState<ModalType | null>(null);
  const [preselectedTicket, setPreselectedTicket] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleOpenModal = (type: ModalType, ticketId?: string) => {
    setPreselectedTicket(ticketId);
    setModalType(type);
  };

  const handleSocialDemoClick = (platform: string, handle: string) => {
    setToastMessage(`${platform} (${handle}) — demo handle for a fictional organisation.`);
    window.setTimeout(() => {
      setToastMessage((current) =>
        current?.startsWith(platform) ? null : current
      );
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] text-[#11152C]">
      <PageSegmentIndicator />
      <Navbar onOpenModal={(type) => handleOpenModal(type)} />

      <main>
        <HeroSection onOpenModal={handleOpenModal} />
        <AboutSection onOpenModal={handleOpenModal} />

        {/* Cinematic Scroll-Zoom Transition: About -> History (1998 Bloomsbury Mailing Desk) */}
        <ScrollScenePortal
          imageSrc={GENERATED_IMAGES.bloomsburyMail1998}
          imageAlt="Rainy Bloomsbury window, vintage blue-and-red striped airmail envelopes, frothy teh tarik, and a 1998 CRT desktop"
          kicker="REWIND TO AUTUMN 1998 · BLOOMSBURY, LONDON"
          headline="Before there were 42 societies, there was one mailing list."
          subline="Scroll into the kitchen table where six Malaysian postgraduate students traded Hari Raya prayer times, spare rooms, and airmail letters home."
          stampLabel="AIRMAIL · WC1 LONDON"
          theme="vintage"
        />

        <HistorySection />
        <VisionMissionSection />
        <CommitteeSection />

        {/* Cinematic Scroll-Zoom Transition: Committee -> Festival Rantau 2027 */}
        <ScrollScenePortal
          imageSrc={GENERATED_IMAGES.pasarMalam}
          imageAlt="Twilight lantern avenue of an evening Malaysian night market in a London park"
          kicker="ENTERING RIVERSIDE FIELDS · JUNE 2027"
          headline="When evening falls, a London field becomes a kampung."
          subline="60 food stalls, live Bornean sape and bharatanatyam, handmade wau kites, and warm Pasar Malam lanterns until 21:00."
          stampLabel="FESTIVAL RANTAU"
          theme="twilight"
        />

        <FestivalSection onOpenModal={handleOpenModal} />
        <GetInvolvedAndFooter
          onOpenModal={handleOpenModal}
          onSocialDemoClick={handleSocialDemoClick}
        />
      </main>

      <DemoActionModal
        openType={modalType}
        preselectedTicketId={preselectedTicket}
        onClose={() => setModalType(null)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-lg bg-[#0B1033] text-white text-xs sm:text-sm border border-[#CCFF00]/50 shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
