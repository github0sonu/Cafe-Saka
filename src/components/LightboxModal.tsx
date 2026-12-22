import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/cafeData';
import { nextGalleryIndex } from '../utils/cafeLogic';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

export function LightboxModal({ activeIndex, onChangeIndex }: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onChangeIndex(null);
      } else if (event.key === 'ArrowRight') {
        onChangeIndex(nextGalleryIndex(activeIndex, GALLERY_PHOTOS.length, 1));
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex(nextGalleryIndex(activeIndex, GALLERY_PHOTOS.length, -1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, onChangeIndex]);

  const photo = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <AnimatePresence>
      {photo && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery photo: ${photo.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onChangeIndex(null)}
            className="fixed inset-0 bg-[#0E1310]/88 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-sm bg-[#151A17] text-[#F7F6F2]"
          >
            <div className="relative aspect-[16/10] w-full bg-[#0E1310]">
              <SafeImage
                src={photo.src}
                alt={photo.title}
                className="h-full w-full object-cover"
              />

              <button
                type="button"
                aria-label="Close photo lightbox"
                onClick={() => onChangeIndex(null)}
                className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm bg-[#0E1310]/70 text-[#F7F6F2] hover:bg-[#0E1310]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  onChangeIndex(nextGalleryIndex(activeIndex, GALLERY_PHOTOS.length, -1))
                }
                className="absolute top-1/2 left-4 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm bg-[#0E1310]/70 text-[#F7F6F2] hover:bg-[#0E1310]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Next photo"
                onClick={() =>
                  onChangeIndex(nextGalleryIndex(activeIndex, GALLERY_PHOTOS.length, 1))
                }
                className="absolute top-1/2 right-4 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm bg-[#0E1310]/70 text-[#F7F6F2] hover:bg-[#0E1310]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-normal">{photo.title}</h3>
                <p className="mt-0.5 text-xs text-[#F7F6F2]/75">{photo.caption}</p>
              </div>
              <span className="font-mono text-xs text-[#F7F6F2]/65 tabular-nums">
                {activeIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
