import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Expand, Star } from 'lucide-react';
import {
  CAFE_PROFILE,
  GALLERY_PHOTOS,
  REVIEW_HIGHLIGHTS,
  REVIEW_TOPICS,
} from '../data/cafeData';
import type { ReviewTopic } from '../types/cafe';
import { filterReviews } from '../utils/cafeLogic';
import { SafeImage } from './SafeImage';
import { AnimatedMetric, RevealBlock } from './motion/MotionPrimitives';

interface GalleryReviewsSectionProps {
  onSelectPhoto: (index: number) => void;
}

export function GalleryReviewsSection({ onSelectPhoto }: GalleryReviewsSectionProps) {
  const [topic, setTopic] = useState<ReviewTopic>('All');

  const visibleReviews = useMemo(
    () => filterReviews(REVIEW_HIGHLIGHTS, topic),
    [topic]
  );

  return (
    <>
      <section id="gallery" className="scroll-mt-16 bg-[#F7F6F2] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <RevealBlock className="flex flex-col justify-between gap-4 border-b border-[#DEDBD2] pb-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#565F58]">
                03. Inside B-6 Market
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[#151A17] [text-wrap:balance]">
                Warm light, stone plates & parkside calm.
              </h2>
            </div>

            <a
              href={CAFE_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] w-fit items-center gap-1.5 border-b border-[#151A17] pb-0.5 text-sm font-medium text-[#151A17] transition-opacity hover:opacity-75"
            >
              <span>Follow {CAFE_PROFILE.handle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_PHOTOS.map((photo, index) => (
              <RevealBlock key={photo.id} delay={index * 0.05}>
                <button
                  type="button"
                  onClick={() => onSelectPhoto(index)}
                  aria-label={`Open full view of ${photo.title}`}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-sm bg-[#EFEDE7] text-left"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0E1310]/78 via-[#0E1310]/12 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-[#F7F6F2]">
                    <div>
                      <p className="text-[11px] font-medium tracking-wide text-[#F7F6F2]/75">
                        {photo.category}
                      </p>
                      <p className="mt-0.5 font-display text-base font-normal">
                        {photo.title}
                      </p>
                    </div>
                    <Expand
                      className="h-4 w-4 shrink-0 text-[#F7F6F2]/80 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-16 border-t border-[#DEDBD2] bg-[#EFEDE7] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <RevealBlock className="flex flex-col justify-between gap-8 border-b border-[#DEDBD2] pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#565F58]">
                04. Guest Impressions
              </p>
              <div className="mt-3 flex flex-wrap items-baseline gap-4">
                <h2 className="font-display text-[clamp(2.5rem,4.5vw,3.75rem)] leading-none font-normal tracking-tight text-[#151A17]">
                  <AnimatedMetric value={CAFE_PROFILE.ratingValue} decimals={1} />
                </h2>
                <div>
                  <div className="flex items-center gap-1 text-[#8A5B3D]" aria-label="4.5 out of 5 stars">
                    <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-current opacity-50" aria-hidden="true" />
                  </div>
                  <p className="mt-1 text-xs text-[#565F58]">
                    Based on <span className="tabular-nums">1,000+</span> Google Maps, Swiggy & District reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div
                role="tablist"
                aria-label="Filter guest review highlights"
                className="flex flex-wrap items-center gap-1 rounded-sm bg-[#E4E1D7] p-1"
              >
                {REVIEW_TOPICS.map((item) => {
                  const active = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTopic(item)}
                      className={`relative min-h-[34px] cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        active ? 'text-[#151A17]' : 'text-[#565F58] hover:text-[#151A17]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeReviewTab"
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0 rounded-sm bg-[#FCFBF8] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                        />
                      )}
                      <span className="relative z-10">{item}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={CAFE_PROFILE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1F4A38] underline-offset-4 hover:underline"
              >
                <span>Read all live reviews on Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review, idx) => (
              <RevealBlock key={review.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-sm border border-[#DEDBD2] bg-[#FCFBF8] p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#565F58]">
                      <span>{review.topic}</span>
                      <span className="font-mono font-medium text-[#151A17] tabular-nums">
                        {review.rating.toFixed(1)} ★
                      </span>
                    </div>
                    <p className="mt-4 font-display text-[17px] leading-[1.55] font-normal text-[#151A17]">
                      “{review.quote}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#DEDBD2]/70 pt-3.5 text-xs text-[#565F58]">
                    <p className="font-medium text-[#151A17]">{review.source}</p>
                    <p className="mt-0.5">{review.visitContext}</p>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
