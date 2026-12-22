import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Trash2, X } from 'lucide-react';
import { CAFE_PROFILE, TIME_SLOTS, WORKSHOPS } from '../data/cafeData';
import type {
  ReservationDraft,
  ReservationErrors,
  SavedReservation,
} from '../types/cafe';
import {
  formatINR,
  generateBookingCode,
  validateReservationForm,
} from '../utils/cafeLogic';

interface ReservationModalProps {
  open: boolean;
  initialWorkshopId?: string | null;
  savedBookings: SavedReservation[];
  onClose: () => void;
  onSaveBooking: (booking: SavedReservation) => void;
  onCancelBooking: (code: string) => void;
}

type ModalTab = 'form' | 'saved';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationModal({
  open,
  initialWorkshopId,
  savedBookings,
  onClose,
  onSaveBooking,
  onCancelBooking,
}: ReservationModalProps) {
  const todayIso = getTodayIso();
  const [tab, setTab] = useState<ModalTab>('form');
  const [confirmed, setConfirmed] = useState<SavedReservation | null>(null);
  const [errors, setErrors] = useState<ReservationErrors>({});

  const [draft, setDraft] = useState<ReservationDraft>({
    kind: initialWorkshopId ? 'workshop' : 'table',
    workshopId: initialWorkshopId ?? WORKSHOPS[0].id,
    fullName: '',
    phone: '',
    date: todayIso,
    timeSlot: TIME_SLOTS[4],
    guests: 2,
    seating: 'Window Park View',
    notes: '',
  });

  useEffect(() => {
    if (!open) return;
    setTab('form');
    setConfirmed(null);
    setErrors({});
    setDraft((prev) => ({
      ...prev,
      kind: initialWorkshopId ? 'workshop' : 'table',
      workshopId: initialWorkshopId ?? prev.workshopId ?? WORKSHOPS[0].id,
      date: prev.date || todayIso,
    }));
  }, [open, initialWorkshopId, todayIso]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateReservationForm(draft, todayIso);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const workshop = WORKSHOPS.find((w) => w.id === draft.workshopId);
    const code = generateBookingCode(
      `${draft.fullName.trim()}|${draft.date}|${draft.timeSlot}|${draft.kind}|${Date.now()}`
    );

    const record: SavedReservation = {
      ...draft,
      fullName: draft.fullName.trim(),
      phone: draft.phone.trim(),
      code,
      workshopTitle: draft.kind === 'workshop' ? workshop?.title : undefined,
      createdAt: new Date().toISOString(),
    };

    onSaveBooking(record);
    setConfirmed(record);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reserve a table or workshop seat at Cafe Saka"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E1310]/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-sm bg-[#F7F6F2] text-[#151A17] shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-[#DEDBD2] px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-normal">
                  Reserve at Cafe Saka
                </h2>
                <p className="mt-0.5 text-xs text-[#565F58]">
                  B-6 Market, Safdarjung Enclave · {CAFE_PROFILE.hoursLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reservation dialog"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#565F58] hover:bg-[#EFEDE7] hover:text-[#151A17]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-[#DEDBD2] bg-[#EFEDE7] px-6 py-2">
              <div role="tablist" aria-label="Reservation dialog sections" className="flex gap-4">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'form'}
                  onClick={() => {
                    setTab('form');
                    setConfirmed(null);
                  }}
                  className={`min-h-[36px] cursor-pointer border-b-2 text-xs font-semibold transition-colors ${
                    tab === 'form'
                      ? 'border-[#1F4A38] text-[#151A17]'
                      : 'border-transparent text-[#565F58] hover:text-[#151A17]'
                  }`}
                >
                  New Reservation
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'saved'}
                  onClick={() => setTab('saved')}
                  className={`min-h-[36px] cursor-pointer border-b-2 text-xs font-semibold transition-colors ${
                    tab === 'saved'
                      ? 'border-[#1F4A38] text-[#151A17]'
                      : 'border-transparent text-[#565F58] hover:text-[#151A17]'
                  }`}
                >
                  My Bookings (<span className="tabular-nums">{savedBookings.length}</span>)
                </button>
              </div>
            </div>

            <div className="p-6">
              {tab === 'saved' ? (
                savedBookings.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-display text-lg text-[#151A17]">
                      No saved bookings yet
                    </p>
                    <p className="mt-1 text-sm text-[#565F58]">
                      Table and workshop requests you submit here will appear immediately.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {savedBookings.map((booking) => (
                      <li
                        key={booking.code}
                        className="rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-mono text-xs font-medium text-[#1F4A38]">
                              {booking.code}
                            </p>
                            <h3 className="mt-1 text-sm font-semibold text-[#151A17]">
                              {booking.kind === 'workshop'
                                ? booking.workshopTitle ?? 'Workshop Seat'
                                : `Table for ${booking.guests} · ${booking.seating}`}
                            </h3>
                            <p className="mt-1 text-xs text-[#565F58]">
                              {booking.fullName} · {booking.date} at {booking.timeSlot}
                            </p>
                            <p className="mt-0.5 text-xs text-[#565F58] tabular-nums">
                              {booking.phone} · {booking.guests}{' '}
                              {booking.guests === 1 ? 'guest' : 'guests'}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Cancel booking ${booking.code}`}
                            onClick={() => onCancelBooking(booking.code)}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm text-[#565F58] hover:bg-[#EFEDE7] hover:text-[#8A3B2B]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : confirmed ? (
                <div className="py-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#1F4A38]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-2xl font-normal text-[#151A17]">
                    Request Saved
                  </h3>
                  <p className="mt-1 font-mono text-sm font-medium text-[#1F4A38]">
                    Reference: {confirmed.code}
                  </p>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#565F58]">
                    Thank you, {confirmed.fullName}. Your{' '}
                    {confirmed.kind === 'workshop'
                      ? `${confirmed.workshopTitle} seat`
                      : `table for ${confirmed.guests}`}{' '}
                    on {confirmed.date} at {confirmed.timeSlot} is saved in My Bookings.
                    Please call {CAFE_PROFILE.phoneDisplay} for same-day changes.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setTab('saved')}
                      className="inline-flex min-h-[40px] cursor-pointer items-center rounded-sm border border-[#151A17] px-4 py-2 text-xs font-medium text-[#151A17]"
                    >
                      View My Bookings
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex min-h-[40px] cursor-pointer items-center rounded-sm bg-[#1F4A38] px-5 py-2 text-xs font-medium text-[#F7F6F2]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-2 gap-1 rounded-sm bg-[#EFEDE7] p-1">
                    <button
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, kind: 'table' }))}
                      className={`min-h-[38px] cursor-pointer rounded-sm text-xs font-medium transition-colors ${
                        draft.kind === 'table'
                          ? 'bg-[#FCFBF8] text-[#151A17] shadow-sm'
                          : 'text-[#565F58]'
                      }`}
                    >
                      Reserve Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft((p) => ({ ...p, kind: 'workshop' }))}
                      className={`min-h-[38px] cursor-pointer rounded-sm text-xs font-medium transition-colors ${
                        draft.kind === 'workshop'
                          ? 'bg-[#FCFBF8] text-[#151A17] shadow-sm'
                          : 'text-[#565F58]'
                      }`}
                    >
                      Workshop Seat
                    </button>
                  </div>

                  {draft.kind === 'workshop' && (
                    <div>
                      <label
                        htmlFor="workshop-select"
                        className="mb-1.5 block text-xs font-medium text-[#151A17]"
                      >
                        Choose Workshop
                      </label>
                      <select
                        id="workshop-select"
                        value={draft.workshopId}
                        onChange={(event) =>
                          setDraft((p) => ({ ...p, workshopId: event.target.value }))
                        }
                        className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17]"
                      >
                        {WORKSHOPS.map((w) => (
                          <option key={w.id} value={w.id}>
                            {w.title} — {formatINR(w.price)}
                          </option>
                        ))}
                      </select>
                      {errors.workshopId && (
                        <p className="mt-1 text-xs text-[#9E2A2B]">{errors.workshopId}</p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="mb-1.5 block text-xs font-medium text-[#151A17]"
                      >
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={draft.fullName}
                        onChange={(event) =>
                          setDraft((p) => ({ ...p, fullName: event.target.value }))
                        }
                        placeholder="e.g., Riya Verma"
                        className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17]"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#9E2A2B]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="mb-1.5 block text-xs font-medium text-[#151A17]"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={draft.phone}
                        onChange={(event) =>
                          setDraft((p) => ({ ...p, phone: event.target.value }))
                        }
                        placeholder="98765 43210"
                        className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17]"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#9E2A2B]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="mb-1.5 block text-xs font-medium text-[#151A17]"
                      >
                        Date
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={todayIso}
                        value={draft.date}
                        onChange={(event) =>
                          setDraft((p) => ({ ...p, date: event.target.value }))
                        }
                        className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17]"
                      />
                      {errors.date && (
                        <p className="mt-1 text-xs text-[#9E2A2B]">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="mb-1.5 block text-xs font-medium text-[#151A17]"
                      >
                        Time Slot
                      </label>
                      <select
                        id="res-time"
                        value={draft.timeSlot}
                        onChange={(event) =>
                          setDraft((p) => ({ ...p, timeSlot: event.target.value }))
                        }
                        className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="mb-1.5 block text-xs font-medium text-[#151A17]"
                      >
                        Guests
                      </label>
                      <input
                        id="res-guests"
                        type="number"
                        min={1}
                        max={12}
                        value={draft.guests}
                        onChange={(event) =>
                          setDraft((p) => ({
                            ...p,
                            guests: Number.parseInt(event.target.value, 10) || 1,
                          }))
                        }
                        className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17] tabular-nums"
                      />
                      {errors.guests && (
                        <p className="mt-1 text-xs text-[#9E2A2B]">{errors.guests}</p>
                      )}
                    </div>
                  </div>

                  {draft.kind === 'table' && (
                    <div>
                      <label
                        htmlFor="res-seating"
                        className="mb-1.5 block text-xs font-medium text-[#151A17]"
                      >
                        Seating Preference
                      </label>
                      <select
                        id="res-seating"
                        value={draft.seating}
                        onChange={(event) =>
                          setDraft((p) => ({
                            ...p,
                            seating: event.target.value as ReservationDraft['seating'],
                          }))
                        }
                        className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17]"
                      >
                        <option value="Window Park View">Window Park View</option>
                        <option value="Main Coffee Bar">Main Coffee Bar</option>
                        <option value="Quiet Corner">Quiet Corner</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="mb-1.5 block text-xs font-medium text-[#151A17]"
                    >
                      Notes (optional)
                    </label>
                    <input
                      id="res-notes"
                      type="text"
                      value={draft.notes}
                      onChange={(event) =>
                        setDraft((p) => ({ ...p, notes: event.target.value }))
                      }
                      placeholder="Bringing a pet, birthday table, allergy note..."
                      className="min-h-[42px] w-full rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] px-3 py-2 text-sm text-[#151A17]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#1F4A38] px-6 py-3 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#163629]"
                  >
                    {draft.kind === 'workshop'
                      ? 'Confirm Workshop Request'
                      : 'Confirm Table Request'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
