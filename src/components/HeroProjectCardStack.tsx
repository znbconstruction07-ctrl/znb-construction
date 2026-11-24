import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  ExternalLink,
  Layers,
  Sparkles
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/siteData';

interface HeroProjectCardStackProps {
  onSelectProject: (id: string) => void;
}

export const HeroProjectCardStack: React.FC<HeroProjectCardStackProps> = ({ onSelectProject }) => {
  // Handpicked hero showcase projects with stunning real site imagery
  const heroProjects = [
    {
      ...PROJECTS_DATA.find(p => p.id === 'india-street-glasgow')!,
      heroImage: '/assets/india-street-glasgow.jpg',
      badge: 'Watkin Jones Group',
      highlightScope: '3 Slipform Cores & RC Superstructure',
      statPrimary: '19 Storeys',
      statSecondary: '18,450 m²'
    },
    {
      ...PROJECTS_DATA.find(p => p.id === 'rockingham-street-london')!,
      heroImage: '/assets/rockingham/00_HERO_Rockingham_Street_1920x1080.webp',
      badge: 'Live Rail Infrastructure',
      highlightScope: '24-Storey Slipform Climb Cycle',
      statPrimary: '24 Storeys',
      statSecondary: '76m Ascent'
    },
    {
      ...PROJECTS_DATA.find(p => p.id === 'watkin-road-wembley')!,
      heroImage: '/assets/watkin-road-wembley-3.jpg',
      badge: 'HG Construction',
      highlightScope: 'Twin High-Rise Slipform Towers',
      statPrimary: '27 & 21 Storeys',
      statSecondary: '609 Beds'
    },
    {
      ...PROJECTS_DATA.find(p => p.id === 'x1-media-city')!,
      heroImage: '/assets/x1-1024x777.jpg',
      badge: 'Vermont Construction',
      highlightScope: 'Twin 27-Storey Superstructures',
      statPrimary: '550 Units',
      statSecondary: '7,500 m³ PT'
    }
  ].filter(p => p && p.id);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-slide every 6 seconds if not hovered/paused
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroProjects.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, heroProjects.length]);

  const activeProject = heroProjects[activeIndex];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % heroProjects.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + heroProjects.length) % heroProjects.length);
  };

  return (
    <div 
      className="relative w-full h-full min-h-[520px] lg:min-h-[82vh] xl:min-h-[86vh] flex flex-col justify-between overflow-hidden bg-slate-950 select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Images with smooth cross-fade */}
      {heroProjects.map((proj, idx) => (
        <div
          key={proj.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={proj.heroImage}
            alt={proj.title}
            className={`w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.08] transition-transform duration-[7000ms] ease-out ${
              idx === activeIndex ? 'scale-105' : 'scale-100'
            }`}
          />
          {/* Subtle multi-stop gradient overlay for crisp readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/40 pointer-events-none" />
        </div>
      ))}

      {/* Signature vertical blue glowing accent line */}
      <div className="absolute top-0 bottom-0 left-6 sm:left-10 w-[3px] bg-[#2F6FDE] shadow-[0_0_14px_rgba(47,111,222,0.85)] z-30 pointer-events-none" />

      {/* Top Floating Glass Badge Bar */}
      <div className="relative z-30 pt-6 px-6 sm:px-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-[#0b0d14]/85 backdrop-blur-md border border-slate-700/80 text-[#8FB8FF] text-[11px] font-mono font-bold px-3 py-1.5 rounded-full shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#2F6FDE]" />
            FEATURED PROJECT {activeIndex + 1} OF {heroProjects.length}
          </span>
          <span className="hidden sm:inline-flex text-[11px] font-mono text-slate-300 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-800">
            {activeProject.location}
          </span>
        </div>

        {/* Carousel Prev/Next Navigation Controls */}
        <div className="flex items-center gap-1.5 bg-[#0b0d14]/80 backdrop-blur-md border border-slate-700/80 rounded-full p-1 shadow-xl">
          <button
            onClick={handlePrev}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800/80 transition cursor-pointer"
            aria-label="Previous Project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono text-slate-400 px-1 font-bold">
            0{activeIndex + 1} / 0{heroProjects.length}
          </span>
          <button
            onClick={handleNext}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800/80 transition cursor-pointer"
            aria-label="Next Project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Center Floating Active Project Highlight Card */}
      <div className="relative z-30 px-6 sm:px-10 my-auto py-8">
        <div 
          onClick={() => onSelectProject(activeProject.id)}
          className="max-w-xl bg-[#0b0d14]/85 backdrop-blur-md border border-slate-700/80 hover:border-[#2F6FDE] rounded-2xl p-5 sm:p-6 shadow-2xl transition-all duration-300 cursor-pointer group/card hover:scale-[1.01]"
        >
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase text-[#8FB8FF] bg-blue-950/70 border border-blue-800/60 px-2.5 py-0.5 rounded">
              {activeProject.badge}
            </span>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              {activeProject.status} Scheme
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tight group-hover/card:text-[#8FB8FF] transition mb-2">
            {activeProject.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 line-clamp-2">
            {activeProject.summary}
          </p>

          {/* Quick Metrics Bar inside Floating Card */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-3 border-t border-slate-800/90 text-xs">
            <div>
              <span className="block text-[10px] font-mono text-slate-400 uppercase">Scale / Height</span>
              <span className="font-bold text-white font-mono">{activeProject.statPrimary}</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono text-slate-400 uppercase">Key Spec</span>
              <span className="font-bold text-[#8FB8FF] font-mono">{activeProject.statSecondary}</span>
            </div>
            <div className="hidden sm:flex flex-col justify-center items-end">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8FB8FF] group-hover/card:text-white transition">
                Full Spec <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Thumbnail Card Stack Strip */}
      <div className="relative z-30 bg-[#0b0d14]/95 backdrop-blur-md border-t border-slate-800/90 px-6 sm:px-10 py-3.5">
        <div className="flex items-center justify-between gap-4 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#2F6FDE]" />
            SELECT PROJECT CARD TO INSPECT:
          </span>
          <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
            Click any card to switch view
          </span>
        </div>

        {/* Thumbnails Row */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {heroProjects.map((proj, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={proj.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-xl overflow-hidden text-left p-1.5 sm:p-2 transition-all duration-300 border cursor-pointer ${
                  isSelected 
                    ? 'bg-[#111624] border-[#2F6FDE] ring-2 ring-[#2F6FDE]/40 shadow-lg scale-[1.02]' 
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden shrink-0 border border-slate-800 bg-slate-950">
                    <img src={proj.heroImage} alt={proj.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 hidden md:block">
                    <span className="block text-[11px] font-bold text-white truncate">
                      {proj.title.split(',')[0]}
                    </span>
                    <span className="block text-[10px] font-mono text-[#8FB8FF] truncate">
                      {proj.statPrimary}
                    </span>
                  </div>
                </div>

                {/* Progress bar line beneath active card */}
                {isSelected && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2F6FDE]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
