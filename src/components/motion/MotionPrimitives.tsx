import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#1F4A38]"
      style={{ scaleX }}
    />
  );
}

interface SplitHeadlineProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2';
}

export function SplitHeadline({ text, className = '', as = 'h1' }: SplitHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.72,
              delay: 0.08 + index * 0.065,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({ children, className = '', delay = 0 }: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightSurface({
  children,
  className = '',
  spotlightColor = 'rgba(31, 74, 56, 0.09)',
}: SpotlightSurfaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const prefersReduced = useReducedMotion();

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setCoords(null)}
      className={`relative overflow-hidden ${className}`}
    >
      {!prefersReduced && coords && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface MagneticActionProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticAction({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
}: MagneticActionProps) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.14);
    y.set(dy * 0.14);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface AnimatedMetricProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function AnimatedMetric({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  className = '',
}: AnimatedMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced || !isInView || animatedRef.current) {
      return;
    }
    animatedRef.current = true;

    let frame = 0;
    const start = performance.now();
    const duration = 680;
    const startVal = value * 0.72;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(startVal + (value - startVal) * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, prefersReduced, value]);

  const formatNum = (n: number) =>
    decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-IN');

  const finalLabel = `${prefix}${formatNum(value)}${suffix}`;

  return (
    <span
      ref={ref}
      aria-label={finalLabel}
      className={`tabular-nums ${className}`}
    >
      {prefix}
      {formatNum(display)}
      {suffix}
    </span>
  );
}

interface ParallaxImageFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxImageFrame({
  children,
  className = '',
  offset = 32,
}: ParallaxImageFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : offset]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, prefersReduced ? 1.02 : 1.09]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function MarqueeStrip({ items }: { items: string[] }) {
  const duplicated = [...items, ...items];

  return (
    <div
      className="marquee-wrap overflow-hidden border-y border-[#DEDBD2] bg-[#EFEDE7] py-3.5"
      aria-label="Cafe Saka highlights"
    >
      <div className="marquee-track items-center gap-10">
        {duplicated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-sm tracking-wide text-[#151A17]/85 md:text-[15px]">
              {item}
            </span>
            <span aria-hidden="true" className="text-xs text-[#8A5B3D]">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
