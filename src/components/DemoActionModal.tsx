import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { RANTAU_CONTENT } from '../data/rantauContent';

export type ModalType =
  | 'tickets'
  | 'join'
  | 'volunteer'
  | 'stall'
  | 'affiliate'
  | 'partner';

interface DemoActionModalProps {
  openType: ModalType | null;
  preselectedTicketId?: string;
  onClose: () => void;
}

const MODAL_META: Record<
  ModalType,
  { title: string; subtitle: string; ctaLabel: string }
> = {
  tickets: {
    title: 'Reserve Festival Rantau 2027 passes',
    subtitle: 'Sat 12 – Sun 13 June 2027 · Riverside Fields, London (fictional venue)',
    ctaLabel: 'Confirm demo reservation',
  },
  join: {
    title: 'Join Rantau UK — it’s free',
    subtitle: 'Connect with your regional chapter, receive event updates & Arrival Buddy matching.',
    ctaLabel: 'Complete demo sign-up',
  },
  volunteer: {
    title: 'Volunteer with Rantau UK',
    subtitle: '100% volunteer-run across Festival Rantau, Arrival Buddies and the welfare helpline.',
    ctaLabel: 'Submit demo interest',
  },
  stall: {
    title: 'Apply for a Jalan Makan or Craft Stall',
    subtitle: '60 food and artisanal craft stalls planned for Festival Rantau 2027.',
    ctaLabel: 'Send demo stall application',
  },
  affiliate: {
    title: 'Affiliate your association',
    subtitle: 'Campus Malaysian society or regional community group? Join our 42-member network.',
    ctaLabel: 'Submit demo affiliation',
  },
  partner: {
    title: 'Partner with Rantau UK',
    subtitle: 'Support Festival Rantau 2027, student bursaries or the community welfare fund.',
    ctaLabel: 'Send demo enquiry',
  },
};

export function DemoActionModal({
  openType,
  preselectedTicketId,
  onClose,
}: DemoActionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [chapter, setChapter] = useState(RANTAU_CONTENT.about.chapters[0].name);
  const [ticketTierId, setTicketTierId] = useState(preselectedTicketId || 'early-bird');
  const [ticketDay, setTicketDay] = useState<'Saturday 12 June' | 'Sunday 13 June'>('Saturday 12 June');
  const [quantity, setQuantity] = useState(2);
  const [roleInterest, setRoleInterest] = useState('Festival Rantau steward');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTicketId) {
      setTicketTierId(preselectedTicketId);
    }
  }, [preselectedTicketId]);

  useEffect(() => {
    if (!openType) return;
    setSubmitted(false);
    setError('');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [openType, onClose]);

  if (!openType) return null;

  const meta = MODAL_META[openType];
  const selectedTier =
    RANTAU_CONTENT.flagshipEvent.tickets.find((t) => t.id === ticketTierId) ??
    RANTAU_CONTENT.flagshipEvent.tickets[0];
  const estimatedTotal = selectedTier.unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a sample name to preview the confirmation.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid-looking sample email address (e.g. demo@rantau-uk.example).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1033]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg">
        {/* 10% weird colour shot behind modal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-2xl bg-[#CCFF00]/25 blur-xl"
        />
        <div className="relative w-full rounded-xl bg-white text-[#0B1033] border border-[#0B1033]/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 bg-[#0B1033] text-[#F5F6FA] flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#CCFF00] tracking-wide">
                DEMO PREVIEW · NO DATA STORED
              </p>
              <h3 id="demo-modal-title" className="font-serif text-xl sm:text-2xl mt-1">
                {meta.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{meta.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto">
            {submitted ? (
              <div className="py-4 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#CCFF00] text-[#0B1033] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-[#0B1033]" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-serif text-2xl text-[#0B1033]">
                    Terima kasih, {name}!
                  </h4>
                  <p className="text-sm text-[#434B6B] max-w-sm mx-auto leading-relaxed">
                    {openType === 'tickets'
                      ? `Your demo reservation for ${quantity} × ${selectedTier.type} on ${ticketDay} (${
                          estimatedTotal === 0 ? 'Free' : `£${estimatedTotal}`
                        }) is confirmed in this preview.`
                      : 'Your demo submission has been previewed successfully. In a live site, our regional volunteer committee would follow up within 48 hours.'}
                  </p>
                </div>
                <p className="text-xs text-[#434B6B] bg-[#F5F6FA] border border-[#0B1033]/10 rounded-lg px-4 py-3">
                  Demo content — fictional organisation. Nothing you typed was sent to a server or stored.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-semibold rounded-md bg-[#0B1033] text-white hover:bg-[#121842] transition-colors cursor-pointer"
                >
                  Back to Rantau UK
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {openType === 'tickets' && (
                  <div className="space-y-4 pb-3 border-b border-[#0B1033]/10">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B1033] mb-1.5">
                        Choose festival day
                      </label>
                      <div className="grid grid-cols-2 gap-2 p-1 bg-[#F5F6FA] rounded-lg border border-[#0B1033]/10">
                        {(['Saturday 12 June', 'Sunday 13 June'] as const).map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setTicketDay(day)}
                            className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                              ticketDay === day
                                ? 'bg-[#0B1033] text-[#CCFF00]'
                                : 'text-[#434B6B] hover:text-[#0B1033]'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="ticket-tier"
                          className="block text-xs font-semibold text-[#0B1033] mb-1.5"
                        >
                          Pass tier
                        </label>
                        <select
                          id="ticket-tier"
                          value={ticketTierId}
                          onChange={(e) => setTicketTierId(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm rounded-md border border-[#0B1033]/20 bg-white focus:outline-none focus:border-[#0B1033]"
                        >
                          {RANTAU_CONTENT.flagshipEvent.tickets.map((tier) => (
                            <option key={tier.id} value={tier.id}>
                              {tier.type} — {tier.priceLabel}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="ticket-qty"
                          className="block text-xs font-semibold text-[#0B1033] mb-1.5"
                        >
                          Quantity
                        </label>
                        <input
                          id="ticket-qty"
                          type="number"
                          min={1}
                          max={10}
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(Math.max(1, Math.min(10, Number(e.target.value) || 1)))
                          }
                          className="w-full px-3 py-2.5 text-sm font-mono tabular-nums rounded-md border border-[#0B1033]/20 bg-white focus:outline-none focus:border-[#0B1033]"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm bg-[#F5F6FA] px-4 py-3 rounded-lg">
                      <span className="text-[#434B6B]">Estimated demo total</span>
                      <span className="font-mono font-semibold text-[#0B1033] tabular-nums">
                        {estimatedTotal === 0 ? 'Free' : `£${estimatedTotal}.00`}
                      </span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-xs font-semibold text-[#0B1033] mb-1.5"
                    >
                      Your name (sample)
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      placeholder="e.g. Farah Nadia"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#0B1033]/20 focus:outline-none focus:border-[#0B1033]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-xs font-semibold text-[#0B1033] mb-1.5"
                    >
                      Sample email
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#0B1033]/20 focus:outline-none focus:border-[#0B1033]"
                    />
                  </div>
                </div>

                {(openType === 'join' || openType === 'affiliate') && (
                  <div>
                    <label
                      htmlFor="demo-chapter"
                      className="block text-xs font-semibold text-[#0B1033] mb-1.5"
                    >
                      Nearest UK regional chapter
                    </label>
                    <select
                      id="demo-chapter"
                      value={chapter}
                      onChange={(e) => setChapter(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#0B1033]/20 bg-white focus:outline-none focus:border-[#0B1033]"
                    >
                      {RANTAU_CONTENT.about.chapters.map((ch) => (
                        <option key={ch.name} value={ch.name}>
                          {ch.name} ({ch.hubCities})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {openType === 'volunteer' && (
                  <div>
                    <label
                      htmlFor="demo-role"
                      className="block text-xs font-semibold text-[#0B1033] mb-1.5"
                    >
                      How would you like to help?
                    </label>
                    <select
                      id="demo-role"
                      value={roleInterest}
                      onChange={(e) => setRoleInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#0B1033]/20 bg-white focus:outline-none focus:border-[#0B1033]"
                    >
                      <option value="Festival Rantau steward">Festival Rantau 2027 steward</option>
                      <option value="Arrival Buddy mentor">Arrival Buddy for new students</option>
                      <option value="Welfare helpline rota">Welfare helpline volunteer rota</option>
                      <option value="Regional chapter events">Regional chapter event helper</option>
                    </select>
                  </div>
                )}

                {(openType === 'stall' || openType === 'partner' || openType === 'affiliate') && (
                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="block text-xs font-semibold text-[#0B1033] mb-1.5"
                    >
                      {openType === 'stall'
                        ? 'What Malaysian dish or craft would you love to bring?'
                        : 'Brief note'}
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        openType === 'stall'
                          ? 'e.g. Penang char kway teow, Sarawak kek lapis, hand-drawn batik scarves...'
                          : 'Tell us a little about your society or organisation...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#0B1033]/20 focus:outline-none focus:border-[#0B1033]"
                    />
                  </div>
                )}

                {error && (
                  <p
                    className="text-xs font-semibold text-[#0B1033] bg-[#CCFF00]/45 px-3 py-2 rounded-md"
                    role="alert"
                  >
                    Notice: {error}
                  </p>
                )}

                <p className="text-xs text-[#434B6B]">
                  This is a client-side demo form for a fictional organisation. Do not enter sensitive personal details.
                </p>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-[#434B6B] hover:text-[#0B1033] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold rounded-md bg-[#CCFF00] text-[#0B1033] hover:bg-[#bceb00] border border-[#0B1033]/15 transition-colors cursor-pointer"
                  >
                    {meta.ctaLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
