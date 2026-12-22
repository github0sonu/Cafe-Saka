import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { CAFE_PROFILE, HERO_IMAGE } from '../data/cafeData';
import { SafeImage } from './SafeImage';
import {
  AnimatedMetric,
  MagneticAction,
  ParallaxImageFrame,
  SplitHeadline,
} from './motion/MotionPrimitives';

interface HeroSectionProps {
  onOpenReserve: () => void;
}

export function HeroSection({ onOpenReserve }: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-[#151A17]">
      <div className="relative flex min-h-[82vh] w-full items-end overflow-hidden md:min-h-[88vh]">
        <ParallaxImageFrame className="absolute inset-0">
          <SafeImage
            src={HERO_IMAGE}
            alt="Cafe Saka sunlit interior overlooking Deer Park greenery in Safdarjung Enclave"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </ParallaxImageFrame>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E1310]/88 via-[#0E1310]/38 to-[#0E1310]/45"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-14 md:px-10 md:pb-20">
          <div className="max-w-3xl">
            <p className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#F7F6F2]/88 md:text-sm">
              <span>B-6 Market, Safdarjung Enclave</span>
              <span aria-hidden="true">·</span>
              <span>Opposite Deer Park</span>
              <span aria-hidden="true">·</span>
              <span>New Delhi</span>
            </p>

            <SplitHeadline
              as="h1"
              text="Slow coffee, stone-baked craft & sunlit weekends."
              className="font-display text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[#F7F6F2] [text-wrap:balance]"
            />

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#F7F6F2]/88 md:text-base">
              A calm, pet-friendly neighborhood cafe known for chilled Popcorn Lattes,
              blistered jowar-crust pizzas, and weekend pottery, painting, and Kintsugi
              workshops right beside the park.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticAction
                onClick={onOpenReserve}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-sm bg-[#F7F6F2] px-6 py-3 text-sm font-semibold text-[#151A17] transition-colors hover:bg-white"
              >
                <span>Reserve a Table</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticAction>

              <a
                href="#menu"
                className="inline-flex min-h-[46px] items-center gap-1.5 border-b border-[#F7F6F2]/60 px-1 py-2 text-sm font-medium text-[#F7F6F2] transition-colors hover:border-[#F7F6F2]"
              >
                <span>Explore Menu</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CAFE_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#F7F6F2]/85 transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{CAFE_PROFILE.handle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#151A17] text-[#F7F6F2]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="px-5 py-6 md:px-8 md:py-7">
            <div className="font-display text-2xl font-normal tracking-tight md:text-3xl">
              <AnimatedMetric value={4.5} decimals={1} suffix=" / 5" />
            </div>
            <p className="mt-1 text-xs text-[#F7F6F2]/70 md:text-[13px]">
              Average rating across <span className="tabular-nums">1,000+</span> reviews
            </p>
          </div>
          <div className="px-5 py-6 md:px-8 md:py-7">
            <div className="font-display text-2xl font-normal tracking-tight tabular-nums md:text-3xl">
              10:30 – 11:30
            </div>
            <p className="mt-1 text-xs text-[#F7F6F2]/70 md:text-[13px]">
              Open daily · Morning coffee to late dinner
            </p>
          </div>
          <div className="px-5 py-6 md:px-8 md:py-7">
            <div className="font-display text-2xl font-normal tracking-tight tabular-nums md:text-3xl">
              ₹1,050
            </div>
            <p className="mt-1 text-xs text-[#F7F6F2]/70 md:text-[13px]">
              Typical spend for two guests
            </p>
          </div>
          <div className="px-5 py-6 md:px-8 md:py-7">
            <div className="font-display text-2xl font-normal tracking-tight md:text-3xl">
              Pet Friendly
            </div>
            <p className="mt-1 text-xs text-[#F7F6F2]/70 md:text-[13px]">
              Weekly pottery, painting & Kintsugi tables
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
