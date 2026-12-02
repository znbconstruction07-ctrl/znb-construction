import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  useMotionValue,
  animate,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 1. Global Lenis Smooth Scroll Provider
 * Weighted, physical inertial scrolling with prefers-reduced-motion support.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  return <>{children}</>;
}

/**
 * 2. Scroll-linked Architectural Hairline Progress Indicator
 */
export function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#18181B] origin-left z-[100] pointer-events-none"
      aria-hidden="true"
    />
  );
}

/**
 * 3. Bespoke Initial Architectural Preloader
 * Brief, refined blueprint curtain entrance on initial load.
 */
export function ArchitecturalPreloader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('znb_intro_seen');
  });

  useEffect(() => {
    if (!visible) return;
    if (shouldReduceMotion) {
      setVisible(false);
      sessionStorage.setItem('znb_intro_seen', '1');
      return;
    }
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('znb_intro_seen', '1');
    }, 1050);
    return () => clearTimeout(timer);
  }, [visible, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
          className="fixed inset-0 z-[200] bg-[#FAF7F2] text-[#18181B] flex flex-col items-center justify-center overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          {/* Subtle architectural blueprint grid */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #18181B 1px, transparent 1px), linear-gradient(to bottom, #18181B 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />

          <div className="relative z-10 text-center px-6 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
              className="mb-5 p-2 bg-white rounded-2xl border-2 border-[#18181B] shadow-[0_12px_32px_rgba(24,24,27,0.12)]"
            >
              <img
                src="/assets/znb-logo.jpg"
                alt="ZNB Construction Ltd Logo"
                className="h-20 sm:h-24 w-auto object-contain rounded-xl"
              />
            </motion.div>

            <div className="overflow-hidden mb-2">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.55, delay: 0.08, ease: ARCHITECTURAL_EASE }}
                className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#B45309] font-bold"
              >
                EST. 2013 • MANCHESTER • UNITED KINGDOM
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.65, delay: 0.14, ease: ARCHITECTURAL_EASE }}
                className="text-3xl sm:text-5xl font-black tracking-tight text-[#18181B]"
              >
                ZNB CONSTRUCTION
              </motion.h1>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.22, ease: ARCHITECTURAL_EASE }}
              className="mt-5 h-[2px] w-48 mx-auto bg-gradient-to-r from-transparent via-[#B45309] to-transparent origin-center"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * 4. Masked Line / Block Text Reveal
 * Slides text up from an overflow-hidden mask with architectural easing.
 */
interface MaskedTextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function MaskedTextReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: MaskedTextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className="overflow-hidden">
      <Component
        initial={{ y: '105%', opacity: 0.001 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{
          duration: 0.75,
          delay,
          ease: ARCHITECTURAL_EASE,
        }}
        className={className}
      >
        {children}
      </Component>
    </div>
  );
}

/**
 * 5. Architectural Hairline Divider
 * Draws itself horizontally on viewport entry.
 */
export function ArchitecturalDivider({ className = '' }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={`h-px w-full bg-[#E5DEC9] ${className}`} />;
  }

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.9, ease: ARCHITECTURAL_EASE }}
      className={`h-px w-full bg-[#E5DEC9] origin-left ${className}`}
    />
  );
}

/**
 * 6. Animated Statistical Counter
 * Triggers once on viewport entry, smoothly counting up to the target integer.
 */
interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 1.4,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      if (shouldReduceMotion) setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: ARCHITECTURAL_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, duration, shouldReduceMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * 7. Contextual Magnetic Cursor Pill
 * Appears exclusively over elements with `data-cursor="..."` on desktop pointers.
 */
export function MagneticCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 380, damping: 32, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined' || shouldReduceMotion) return;
    const mq = window.matchMedia('(pointer: fine)');
    setIsPointerFine(mq.matches);
    if (!mq.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest?.('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        setCursorText(cursorEl.getAttribute('data-cursor'));
      } else {
        setCursorText(null);
      }
    };

    const handleMouseLeave = () => setCursorText(null);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (!isPointerFine || shouldReduceMotion) return null;

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: cursorText ? 1 : 0,
        opacity: cursorText ? 1 : 0,
      }}
      transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
      className="fixed top-0 left-0 z-[150] pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="px-3.5 py-1.5 rounded-full bg-[#18181B]/92 backdrop-blur-md text-[#FAF7F2] border border-[#B45309]/50 shadow-xl font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] whitespace-nowrap flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
        {cursorText}
      </div>
    </motion.div>
  );
}

/**
 * 8. Subtle Multi-Plane Depth Parallax Container
 */
export function ParallaxMedia({
  children,
  offset = 24,
  className = '',
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}
