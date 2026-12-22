import { ArrowUpRight, Clock, Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_PROFILE } from '../data/cafeData';
import { RevealBlock } from './motion/MotionPrimitives';

interface VisitFooterProps {
  onOpenReserve: () => void;
}

export function VisitFooter({ onOpenReserve }: VisitFooterProps) {
  return (
    <footer id="visit" className="scroll-mt-16 border-t border-[#DEDBD2] bg-[#F7F6F2]">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
        <RevealBlock className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#565F58]">
                05. Visit Cafe Saka
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.1] font-normal tracking-[-0.02em] text-[#151A17] [text-wrap:balance]">
                Find us across from the trees at Deer Park.
              </h2>

              <dl className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4A38]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#151A17]">Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-[#565F58]">
                      {CAFE_PROFILE.addressLine1}
                      <br />
                      {CAFE_PROFILE.addressLine2}
                      <br />
                      {CAFE_PROFILE.cityPostal}
                    </dd>
                    <dd className="mt-1 text-xs text-[#565F58]">
                      {CAFE_PROFILE.metroNote}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4A38]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#151A17]">Opening Hours</dt>
                    <dd className="mt-0.5 text-[#565F58] tabular-nums">
                      {CAFE_PROFILE.hoursLabel}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4A38]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#151A17]">Reservations & Calls</dt>
                    <dd className="mt-0.5">
                      <a
                        href={CAFE_PROFILE.phoneHref}
                        className="font-mono text-[#151A17] underline-offset-4 hover:text-[#1F4A38] hover:underline tabular-nums"
                      >
                        {CAFE_PROFILE.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4A38]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#151A17]">Instagram</dt>
                    <dd className="mt-0.5">
                      <a
                        href={CAFE_PROFILE.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#151A17] underline-offset-4 hover:text-[#1F4A38] hover:underline"
                      >
                        {CAFE_PROFILE.handle}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenReserve}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm bg-[#1F4A38] px-6 py-2.5 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#163629]"
              >
                Reserve a Table
              </button>
              <a
                href={CAFE_PROFILE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[#151A17] px-5 py-2.5 text-sm font-medium text-[#151A17] transition-colors hover:bg-[#151A17] hover:text-[#F7F6F2]"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <a
              href={CAFE_PROFILE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Cafe Saka B-6 Market location in Google Maps"
              className="group relative flex h-full min-h-[380px] w-full flex-col justify-between overflow-hidden rounded-sm border border-[#DEDBD2] bg-[#E8EBE5] p-6 md:p-8"
            >
              {/* Stylized editorial neighborhood map of Deer Park & B-6 Market */}
              <svg
                aria-hidden="true"
                viewBox="0 0 720 440"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="720" height="440" fill="#EAEBE6" />
                {/* Deer Park greenery zone */}
                <path
                  d="M0 0 H330 C350 95, 315 160, 290 250 C268 328, 285 385, 250 440 H0 Z"
                  fill="#D6E0D3"
                />
                {/* Park lake */}
                <path
                  d="M72 170 C105 132, 185 138, 205 190 C222 234, 178 292, 128 286 C76 280, 44 205, 72 170 Z"
                  fill="#C4D4CE"
                />
                {/* Secondary walking paths */}
                <path
                  d="M0 110 C120 120, 210 70, 310 92"
                  stroke="#F7F6F2"
                  strokeWidth="6"
                  fill="none"
                />
                <path
                  d="M20 330 C130 315, 220 345, 320 290"
                  stroke="#F7F6F2"
                  strokeWidth="5"
                  fill="none"
                />
                {/* Safdarjung Enclave & B-6 Market grid */}
                <path d="M310 0 L282 440" stroke="#FCFBF8" strokeWidth="18" />
                <path d="M295 168 L720 154" stroke="#FCFBF8" strokeWidth="14" />
                <path d="M288 308 L720 298" stroke="#FCFBF8" strokeWidth="14" />
                <path d="M460 0 L452 440" stroke="#FCFBF8" strokeWidth="10" />
                <path d="M605 0 L612 440" stroke="#FCFBF8" strokeWidth="16" />
                <path d="M370 164 L366 306" stroke="#FCFBF8" strokeWidth="7" />
                <path d="M535 160 L535 302" stroke="#FCFBF8" strokeWidth="7" />
                {/* Subtle market building footprints */}
                <rect x="316" y="186" width="38" height="44" rx="2" fill="#DADCD4" />
                <rect x="316" y="242" width="38" height="44" rx="2" fill="#D2D6CE" />
                <rect x="384" y="188" width="52" height="98" rx="2" fill="#DDE0D8" />
                <rect x="470" y="188" width="52" height="44" rx="2" fill="#DDE0D8" />
                <rect x="470" y="244" width="52" height="42" rx="2" fill="#DDE0D8" />
                <rect x="550" y="184" width="42" height="96" rx="2" fill="#DDE0D8" />
                <rect x="320" y="64" width="110" height="72" rx="2" fill="#DDE0D8" />
                <rect x="480" y="64" width="108" height="72" rx="2" fill="#DDE0D8" />
                {/* Neighborhood labels */}
                <text x="165" y="218" fill="#466052" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
                  Deer Park
                </text>
                <text x="484" y="108" fill="#5D665F" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
                  Safdarjung Enclave
                </text>
                <text x="482" y="280" fill="#5D665F" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                  Green Park Metro →
                </text>
                {/* Cafe Saka Pin */}
                <circle cx="335" cy="212" r="22" fill="#1F4A38" fillOpacity="0.16" />
                <circle cx="335" cy="212" r="9" fill="#1F4A38" stroke="#FCFBF8" strokeWidth="3" />
                <rect x="352" y="196" width="102" height="30" rx="3" fill="#151A17" />
                <text x="403" y="216" textAnchor="middle" fill="#F7F6F2" fontSize="12" fontFamily="Fraunces, Georgia, serif">
                  Cafe Saka
                </text>
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#DEDBD2] bg-[#FCFBF8]/95 px-3 py-1.5 text-xs font-medium text-[#151A17]">
                  <Navigation className="h-3.5 w-3.5 text-[#1F4A38]" aria-hidden="true" />
                  <span>B-6 Market · Opposite Deer Park</span>
                </span>
              </div>

              <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 rounded-sm border border-[#DEDBD2] bg-[#FCFBF8]/95 p-5 backdrop-blur-sm">
                <div>
                  <p className="text-xs text-[#565F58]">
                    Safdarjung Enclave, New Delhi 110029
                  </p>
                  <p className="mt-0.5 font-display text-xl font-normal text-[#151A17]">
                    Get live turn-by-turn directions
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#1F4A38] px-4 py-2 text-xs font-medium text-[#F7F6F2] transition-colors group-hover:bg-[#163629]">
                  <span>View Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </RevealBlock>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#DEDBD2] pt-7 text-xs text-[#565F58] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-sm font-semibold text-[#151A17]">
              Cafe Saka
            </span>
            <span aria-hidden="true">·</span>
            <span>Safdarjung Enclave, New Delhi</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} Cafe Saka</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#menu" className="hover:text-[#151A17]">Menu</a>
            <a href="#workshops" className="hover:text-[#151A17]">Workshops</a>
            <a href="#gallery" className="hover:text-[#151A17]">Gallery</a>
            <a href="#reviews" className="hover:text-[#151A17]">Reviews</a>
            <a
              href={CAFE_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#151A17]"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
