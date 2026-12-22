import type {
  BagEntry,
  MenuCategory,
  MenuItem,
  ReservationDraft,
  ReservationErrors,
  ReviewHighlight,
  ReviewTopic,
} from '../types/cafe';

export const GST_RATE = 0.05;

export function formatINR(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₹${safeAmount.toLocaleString('en-IN')}`;
}

export function filterMenuItems(
  items: MenuItem[],
  options: { category: MenuCategory; vegOnly: boolean; query: string }
): MenuItem[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return items.filter((item) => {
    if (options.category !== 'All' && item.category !== options.category) {
      return false;
    }
    if (options.vegOnly && !item.isVeg) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
      return hay.includes(normalizedQuery);
    }
    return true;
  });
}

export function filterReviews(
  reviews: ReviewHighlight[],
  topic: ReviewTopic
): ReviewHighlight[] {
  if (topic === 'All') {
    return reviews;
  }
  return reviews.filter((review) => review.topic === topic);
}

export function calculateBagTotals(entries: BagEntry[]): {
  itemCount: number;
  subtotal: number;
  gst: number;
  total: number;
  estimatedPrepMinutes: number;
} {
  let itemCount = 0;
  let subtotal = 0;
  let maxPrep = 0;

  for (const entry of entries) {
    if (entry.quantity <= 0) continue;
    itemCount += entry.quantity;
    subtotal += entry.item.price * entry.quantity;
    if (entry.item.prepMinutes > maxPrep) {
      maxPrep = entry.item.prepMinutes;
    }
  }

  const gst = Math.round(subtotal * GST_RATE);
  const total = subtotal + gst;
  const estimatedPrepMinutes = itemCount === 0 ? 0 : maxPrep + Math.min(8, Math.max(0, itemCount - 1) * 2);

  return {
    itemCount,
    subtotal,
    gst,
    total,
    estimatedPrepMinutes,
  };
}

export function buildWhatsAppOrderMessage(entries: BagEntry[]): string {
  const totals = calculateBagTotals(entries);
  const lines = entries
    .filter((entry) => entry.quantity > 0)
    .map((entry) => `- ${entry.quantity}x ${entry.item.name} (${formatINR(entry.item.price * entry.quantity)})`);

  return [
    'Hello Cafe Saka, I would like to place a pre-order / dine-in inquiry:',
    '',
    ...lines,
    '',
    `Subtotal: ${formatINR(totals.subtotal)}`,
    `GST (5%): ${formatINR(totals.gst)}`,
    `Estimated Total: ${formatINR(totals.total)}`,
  ].join('\n');
}

export function validateReservationForm(
  draft: ReservationDraft,
  todayIso: string
): ReservationErrors {
  const errors: ReservationErrors = {};

  if (draft.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const digits = draft.phone.replace(/\D/g, '');
  const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!draft.date || draft.date < todayIso) {
    errors.date = 'Choose today or a future date.';
  }

  if (!Number.isInteger(draft.guests) || draft.guests < 1 || draft.guests > 12) {
    errors.guests = 'Party size must be between 1 and 12 guests.';
  }

  if (draft.kind === 'workshop' && !draft.workshopId) {
    errors.workshopId = 'Please select a workshop session.';
  }

  return errors;
}

export function generateBookingCode(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
  }
  const numeric = String(1000 + Math.abs(hash)).padStart(4, '0');
  return `SAKA-${numeric}`;
}

export function nextGalleryIndex(current: number, total: number, direction: 1 | -1): number {
  if (total <= 0) return 0;
  return (current + direction + total) % total;
}
