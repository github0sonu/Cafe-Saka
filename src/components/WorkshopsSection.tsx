import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  WORKSHOPS,
  WORKSHOP_CATEGORIES,
  WORKSHOP_POTTERY_IMAGE,
} from '../data/cafeData';
import type { Workshop, WorkshopCategory } from '../types/cafe';
import { formatINR } from '../utils/cafeLogic';
import { SafeImage } from './SafeImage';
import { RevealBlock, SpotlightSurface } from './motion/MotionPrimitives';

interface WorkshopsSectionProps {
  onReserveWorkshop: (workshop: Workshop) => void;
}

export function WorkshopsSection({ onReserveWorkshop }: WorkshopsSectionProps) {
  const [category, setCategory] = useState<WorkshopCategory>('All');

  const featuredWorkshop = WORKSHOPS[0];
  const filteredWorkshops = useMemo(() => {
    const rest = WORKSHOPS.slice(1);
    if (category === 'All') return rest;
    return WORKSHOPS.filter((w) => w.category === category);
  }, [category]);

  return (
    <section id="workshops" className="scroll-mt-16 bg-[#151A17] py-20 text-[#F7F6F2] md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <RevealBlock className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#F7F6F2]/70">
              02. Weekend Creative Studio
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[#F7F6F2] [text-wrap:balance]">
              Make something with your hands between pours.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter workshops by discipline"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-white/12 bg-white/5 p-1"
          >
            {WORKSHOP_CATEGORIES.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab)}
                  className={`relative min-h-[36px] cursor-pointer rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#151A17]' : 'text-[#F7F6F2]/80 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeWorkshopTab"
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-sm bg-[#F7F6F2]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {category === 'All' && (
          <RevealBlock className="mt-12 grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-white/12 bg-[#1D2420] lg:grid-cols-12">
            <div className="aspect-[4/3] w-full overflow-hidden lg:col-span-7 lg:aspect-auto">
              <SafeImage
                src={WORKSHOP_POTTERY_IMAGE}
                alt="Guests shaping stoneware pottery beside coffee cups at Cafe Saka"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#D4B896]">
                  Featured Session · {featuredWorkshop.category}
                </p>
                <h3 className="mt-3 font-display text-2xl font-normal tracking-tight text-[#F7F6F2] md:text-3xl">
                  {featuredWorkshop.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F6F2]/80">
                  {featuredWorkshop.description}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/12 pt-6 text-xs">
                  <div>
                    <dt className="text-[#F7F6F2]/60">Schedule</dt>
                    <dd className="mt-1 font-medium text-[#F7F6F2]">
                      {featuredWorkshop.schedule}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#F7F6F2]/60">Duration</dt>
                    <dd className="mt-1 font-medium text-[#F7F6F2]">
                      {featuredWorkshop.duration}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-[#F7F6F2]/60">Included in seat</dt>
                    <dd className="mt-1 font-medium text-[#F7F6F2]">
                      {featuredWorkshop.includes}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                <div>
                  <span className="font-mono text-xl font-medium text-[#F7F6F2] tabular-nums">
                    {formatINR(featuredWorkshop.price)}
                  </span>
                  <span className="ml-2 text-xs text-[#F7F6F2]/65">
                    per seat · <span className="tabular-nums">{featuredWorkshop.spotsLeft}</span> left
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onReserveWorkshop(featuredWorkshop)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm bg-[#F7F6F2] px-5 py-2.5 text-sm font-medium text-[#151A17] transition-colors hover:bg-white"
                >
                  <span>Reserve Seat</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </RevealBlock>
        )}

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorkshops.map((workshop, idx) => (
            <RevealBlock key={workshop.id} delay={idx * 0.05}>
              <SpotlightSurface
                spotlightColor="rgba(212, 184, 150, 0.14)"
                className="flex h-full flex-col rounded-sm border border-white/12 bg-[#1B221E] p-6 transition-colors hover:border-white/30"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#F7F6F2]/65">
                      <span>{workshop.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{workshop.duration}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-normal text-[#F7F6F2]">
                      {workshop.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F7F6F2]/75">
                      {workshop.description}
                    </p>
                    <p className="mt-4 text-xs text-[#D4B896]">
                      {workshop.schedule}
                    </p>
                    <p className="mt-1 text-xs text-[#F7F6F2]/60">
                      Includes: {workshop.includes}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-base font-medium text-[#F7F6F2] tabular-nums">
                      {formatINR(workshop.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onReserveWorkshop(workshop)}
                      aria-label={`Reserve seat for ${workshop.title}`}
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-sm font-medium text-[#F7F6F2] underline-offset-4 transition-colors hover:text-[#D4B896] hover:underline"
                    >
                      <span>Reserve Seat</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </SpotlightSurface>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
