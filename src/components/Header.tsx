import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface HeaderProps {
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#workshops', label: 'Workshops' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
];

export function Header({ onOpenReserve }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const surfaceClasses = scrolled
    ? 'bg-[#F7F6F2]/92 text-[#151A17] border-b border-[#DEDBD2] backdrop-blur-md'
    : 'bg-transparent text-[#F7F6F2] border-b border-white/15';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${surfaceClasses}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 md:h-[72px] md:px-10">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 md:text-[22px]"
        >
          Cafe Saka
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-100 ${
                scrolled ? 'text-[#39413B]' : 'text-[#F7F6F2]/90'
              } after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-200 hover:after:w-full`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReserve}
            className={`hidden min-h-[40px] cursor-pointer items-center justify-center rounded-sm px-5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 md:inline-flex ${
              scrolled
                ? 'bg-[#1F4A38] text-[#F7F6F2] hover:bg-[#163629]'
                : 'bg-[#F7F6F2] text-[#151A17] hover:bg-white'
            }`}
          >
            Book a Table
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm md:hidden ${
              scrolled ? 'text-[#151A17]' : 'text-[#F7F6F2]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#DEDBD2] bg-[#F7F6F2] px-5 py-6 text-[#151A17] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-[#DEDBD2]/70 text-base font-medium text-[#151A17]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve();
                }}
                className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#1F4A38] px-5 py-3 text-sm font-medium text-[#F7F6F2] hover:bg-[#163629]"
              >
                Book a Table
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
