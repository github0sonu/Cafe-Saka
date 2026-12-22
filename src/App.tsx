import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { MARQUEE_HIGHLIGHTS } from './data/cafeData';
import type { BagEntry, MenuItem, SavedReservation, Workshop } from './types/cafe';
import { calculateBagTotals, formatINR } from './utils/cafeLogic';
import { MarqueeStrip, ScrollProgressLine } from './components/motion/MotionPrimitives';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { WorkshopsSection } from './components/WorkshopsSection';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { VisitFooter } from './components/VisitFooter';
import { BagDrawer } from './components/BagDrawer';
import { ReservationModal } from './components/ReservationModal';
import { LightboxModal } from './components/LightboxModal';

const BOOKINGS_STORAGE_KEY = 'cafe_saka_bookings_v1';

function readStoredBookings(): SavedReservation[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [bag, setBag] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveWorkshopId, setReserveWorkshopId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedReservation[]>(() =>
    readStoredBookings()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [savedBookings]);

  const handleAddItem = (item: MenuItem) => {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleOpenTableReserve = () => {
    setReserveWorkshopId(null);
    setReserveOpen(true);
  };

  const handleReserveWorkshop = (workshop: Workshop) => {
    setReserveWorkshopId(workshop.id);
    setReserveOpen(true);
  };

  const handleSaveBooking = (booking: SavedReservation) => {
    setSavedBookings((prev) => [booking, ...prev]);
  };

  const handleCancelBooking = (code: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.code !== code));
  };

  const totals = calculateBagTotals(bag);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F6F2] text-[#151A17]">
        <ScrollProgressLine />
        <Header onOpenReserve={handleOpenTableReserve} />

        <main>
          <HeroSection onOpenReserve={handleOpenTableReserve} />
          <MarqueeStrip items={MARQUEE_HIGHLIGHTS} />
          <MenuSection
            bag={bag}
            onAddItem={handleAddItem}
            onUpdateQty={handleUpdateQty}
            onOpenBag={() => setBagOpen(true)}
          />
          <WorkshopsSection onReserveWorkshop={handleReserveWorkshop} />
          <GalleryReviewsSection onSelectPhoto={setLightboxIndex} />
        </main>

        <VisitFooter onOpenReserve={handleOpenTableReserve} />

        {totals.itemCount > 0 && !bagOpen && (
          <div className="fixed right-5 bottom-5 z-30 md:right-8 md:bottom-8">
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label={`Open pre-order bag with ${totals.itemCount} items`}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-sm bg-[#1F4A38] px-5 py-3 text-sm font-medium text-[#F7F6F2] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#163629]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
              </span>
              <span aria-hidden="true" className="text-white/40">
                |
              </span>
              <span className="font-mono tabular-nums">{formatINR(totals.total)}</span>
            </button>
          </div>
        )}

        <BagDrawer
          open={bagOpen}
          bag={bag}
          onClose={() => setBagOpen(false)}
          onUpdateQty={handleUpdateQty}
          onClearBag={() => setBag([])}
        />

        <ReservationModal
          open={reserveOpen}
          initialWorkshopId={reserveWorkshopId}
          savedBookings={savedBookings}
          onClose={() => setReserveOpen(false)}
          onSaveBooking={handleSaveBooking}
          onCancelBooking={handleCancelBooking}
        />

        <LightboxModal
          activeIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
