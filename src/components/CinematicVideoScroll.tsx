import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface CinematicVideoScrollProps {
  totalFrames?: number;
  onExploreClick?: () => void;
}

export const CinematicVideoScroll: React.FC<CinematicVideoScrollProps> = ({
  totalFrames = 240,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [minBufferReady, setMinBufferReady] = useState<boolean>(false);
  const [currentProgress, setCurrentProgress] = useState<number>(0);

  const animationFrameId = useRef<number | null>(null);
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const lastDrawnImageRef = useRef<HTMLImageElement | null>(null);

  // Responsive device mode check (Mobile: width < 768px, Desktop/Tablet: >= 768px)
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', checkIsMobile, { passive: true });
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const frameFolder = isMobile ? '/frames-mobile' : '/frames';

  // Progressive frame preloading with robust concurrent chunking
  useEffect(() => {
    let isCancelled = false;
    imagesRef.current = new Array(totalFrames).fill(null);
    let count = 0;

    // Load first frame immediately to paint instantly on page open
    const firstImg = new Image();
    firstImg.src = `${frameFolder}/frame_000.webp`;
    firstImg.onload = () => {
      if (!isCancelled) {
        imagesRef.current[0] = firstImg;
        lastDrawnImageRef.current = firstImg;
        count++;
        setLoadedCount(count);
        drawFrame(0);
      }
    };
    firstImg.onerror = () => {
      console.warn('Frame 0 failed to load');
    };

    // Staggered loading: load keyframes in small controlled chunks of 6 images
    const keyframes: number[] = [];
    const inBetweenFrames: number[] = [];

    for (let i = 1; i < totalFrames; i++) {
      if (i % 2 === 0) {
        keyframes.push(i);
      } else {
        inBetweenFrames.push(i);
      }
    }

    const loadInChunks = (queue: number[], chunkSize: number, onComplete?: () => void) => {
      if (isCancelled || queue.length === 0) {
        onComplete?.();
        return;
      }

      let activeIndex = 0;
      let running = 0;

      const launchNext = () => {
        if (isCancelled) return;
        if (activeIndex >= queue.length && running === 0) {
          onComplete?.();
          return;
        }

        while (running < chunkSize && activeIndex < queue.length) {
          const idx = queue[activeIndex++];
          running++;
          const img = new Image();
          img.src = `${frameFolder}/frame_${String(idx).padStart(3, '0')}.webp`;
          const handleDone = () => {
            running--;
            if (!isCancelled) {
              launchNext();
            }
          };

          img.onload = () => {
            if (!isCancelled) {
              imagesRef.current[idx] = img;
              count++;
              setLoadedCount(count);
              if (count >= 12) {
                setMinBufferReady(true);
              }
            }
            handleDone();
          };

          img.onerror = () => {
            handleDone();
          };
        }
      };

      launchNext();
    };

    // Load keyframes first with concurrency limit of 6, then in-between frames
    loadInChunks(keyframes, 6, () => {
      if (!isCancelled) {
        loadInChunks(inBetweenFrames, 6);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, frameFolder]);

  // Robust canvas drawing with DPR scaling and guaranteed fallback image
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Find requested frame or the nearest loaded frame
    let img: HTMLImageElement | null = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Search outward for closest available frame
      for (let offset = 1; offset < totalFrames; offset++) {
        const prev = frameIndex - offset;
        if (prev >= 0 && imagesRef.current[prev]?.complete && imagesRef.current[prev]!.naturalWidth > 0) {
          img = imagesRef.current[prev];
          break;
        }
        const next = frameIndex + offset;
        if (next < totalFrames && imagesRef.current[next]?.complete && imagesRef.current[next]!.naturalWidth > 0) {
          img = imagesRef.current[next];
          break;
        }
      }
    }

    // Ultimate fallback: never clear canvas or draw blue void; reuse last painted image
    if (!img || !img.complete || img.naturalWidth === 0) {
      img = lastDrawnImageRef.current;
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    // Support crisp Retina/4K displays (up to 3x DPR on iPhone/iPad/Mac Pro)
    const dpr = Math.min(window.devicePixelRatio || 1, 3);

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const canvasRatio = width / height;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    // Enable high-quality image smoothing on the rendering context
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
    lastDrawnImageRef.current = img;
  };

  // High-performance RAF lerp loop (interpolates targetFrame smoothly)
  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

    const tick = () => {
      // Smooth interpolation towards target frame with gentle easing factor
      currentFrameRef.current = lerp(currentFrameRef.current, targetFrameRef.current, 0.08);
      const targetIndex = Math.max(0, Math.min(totalFrames - 1, Math.round(currentFrameRef.current)));

      drawFrame(targetIndex);

      animationFrameId.current = requestAnimationFrame(tick);
    };

    animationFrameId.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [totalFrames]);

  // Viewport scroll measurement
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const navbarOffset = 80; // height of sticky h-20 navbar
      const effectiveViewportHeight = window.innerHeight - navbarOffset;
      const totalScrollable = rect.height - effectiveViewportHeight;

      if (totalScrollable <= 0) return;

      // Scrolled distance from when container top meets the bottom of navbar
      const scrolled = navbarOffset - rect.top;
      const progress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);

      setCurrentProgress(progress);
      targetFrameRef.current = progress * (totalFrames - 1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [totalFrames]);

  // Stage narrative copy reflecting the 3 engineering milestones
  const getStageContent = () => {
    if (currentProgress < 0.35) {
      return {
        badge: 'ENGINEERING EXCELLENCE • UK-WIDE',
        title: 'PRECISION CONCRETE & SLIPFORM',
        subtitle: 'Turnkey vertical core installations delivered with micron-level tolerance.',
        step: '01 / RIG SETUP & COMMENCEMENT',
      };
    } else if (currentProgress < 0.75) {
      return {
        badge: 'HIGH-TOLERANCE MONOLITHIC CORES',
        title: 'CONTINUOUS 24/7 HYDRAULIC CLIMB',
        subtitle: 'Climbing up to 50 storeys at 4–5m per day with continuous laser alignment.',
        step: '02 / ELEVATION & HYDRAULICS',
      };
    } else {
      return {
        badge: 'NATIONWIDE TIER-1 DELIVERY',
        title: 'SPEED, SAFETY & FIRST-TIME ACCURACY',
        subtitle: 'Eliminating cold-joints, accelerating delivery, and achieving zero-harm standards.',
        step: '03 / TOP OUT & MONOLITHIC FINISH',
      };
    }
  };

  const stage = getStageContent();

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#1e2338]"
      style={{ height: '420vh' }}
    >
      {/* Sticky Fullscreen Player: pinned cleanly below sticky navbar */}
      <div className="sticky top-18 sm:top-20 h-[calc(100dvh-4.5rem)] sm:h-[calc(100dvh-5rem)] w-full overflow-hidden flex items-center justify-center bg-[#1e2338] z-20">
        {/* Fallback image to guarantee immediate visual appearance on any network */}
        <img
          src={`${frameFolder}/frame_000.webp`}
          alt="High-Rise Slipform Construction"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
        />

        {/* Render Canvas */}
        <canvas
          ref={canvasRef}
          className="relative w-full h-full block object-cover z-10"
        />

        {/* Top HUD: Status Bar (Responsive on Mobile, Tablet & Desktop) */}
        <div className="absolute top-3 sm:top-6 lg:top-8 left-0 right-0 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between pointer-events-none z-30">
          <div className="flex items-center gap-2 sm:gap-3 bg-[#1e2338]/90 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-blue-400/20 text-xs text-slate-200 shadow-xl">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#3b82f6] animate-pulse shrink-0" />
            <span className="font-mono-tech tracking-wider uppercase font-semibold text-[10px] sm:text-[11px] text-[#93c5fd] truncate max-w-[150px] sm:max-w-none">
              Slipform Engineering Sequence
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-[#1e2338]/90 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-blue-400/20 text-xs text-slate-200 shadow-xl font-mono-tech">
            <span className="text-slate-300 hidden md:inline text-[11px]">{stage.step}</span>
            <span className="text-slate-500 hidden md:inline">|</span>
            <span className="text-[#93c5fd] font-bold text-[10px] sm:text-xs">{Math.round(currentProgress * 100)}% SCROLLED</span>
          </div>
        </div>

        {/* LinkedIn Button positioned directly over the Gemini logo on desktop */}
        {!isMobile && (
          <a
            href="https://uk.linkedin.com/company/www.znbconstruction.co.uk"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit ZNB Construction Ltd on LinkedIn"
            title="Follow ZNB Construction Ltd on LinkedIn"
            className="absolute bottom-6 right-6 z-30 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-[#0a66c2] hover:bg-[#004182] text-white shadow-2xl border-2 sm:border-3 border-white hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer pointer-events-auto"
          >
            <svg className="w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
        )}

        {/* Bottom Clean Floating Stage Tag: clear, legible, non-intrusive */}
        <div className="absolute bottom-12 sm:bottom-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none w-full max-w-lg px-4 text-center">
          <div className="inline-flex flex-col items-center gap-1 bg-[#1e2338]/85 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-blue-400/20 shadow-xl">
            <span className="text-[10px] sm:text-xs font-mono-tech uppercase tracking-wider text-[#93c5fd] font-bold">
              {stage.badge}
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-white uppercase tracking-tight">
              {stage.title}
            </span>
          </div>
        </div>

        {/* Scroll Indicator Prompt */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-widest text-slate-300/80 pointer-events-none z-30 animate-bounce">
          <ArrowDown className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#93c5fd]" />
          <span>Scroll slowly to view process</span>
        </div>

        {/* Polished Glassmorphic Scroll Loading Screen (Mobile, Tablet & Desktop) */}
        {!minBufferReady && (
          <div className="absolute inset-0 bg-[#0f172a]/85 backdrop-blur-md flex flex-col items-center justify-center z-50 px-4 transition-opacity duration-500">
            <div className="w-full max-w-xs sm:max-w-sm bg-[#1e2338]/95 border border-blue-400/30 rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col items-center text-center">
              {/* Animated Spinner with pulse effect */}
              <div className="relative mb-4 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
                <div className="absolute inset-0 rounded-full bg-blue-500/10 animate-ping pointer-events-none" />
              </div>

              {/* Title & Status */}
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-blue-400 font-semibold mb-1">
                Precision Sequence Initialization
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight mb-2">
                Buffering Slipform Animation
              </h3>
              <p className="text-xs text-slate-300 font-mono-tech mb-4">
                {Math.min(100, Math.round((loadedCount / 12) * 100))}% Ready to Scroll
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden border border-slate-700/50">
                <div
                  className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (loadedCount / 12) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
