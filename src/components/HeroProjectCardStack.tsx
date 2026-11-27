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
      className="relative w-full h-full min-h-[580px] lg:min-h-[82vh] xl:min-h-[86vh] flex flex-col justify-between overflow-hidden bg-[#FAF7F2] select-none group border-r border-[#E5DEC9]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Images with smooth cross-fade - unobstructed visibility */}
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
            className={`w-full h-full object-cover object-center filter contrast-[1.05] transition-transform duration-[7000ms] ease-out ${
              idx === activeIndex ? 'scale-105' : 'scale-100'
            }`}
          />
          {/* Subtle directional vignette only at the very bottom so text stays crisp while upper 75% of image is completely clear */}
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#FAF7F2]/80 via-[#FAF7F2]/20 to-transparent pointer-events-none" />
        </div>
      ))}

      {/* Top Floating Glass Badge Bar */}
      <div className="relative z-30 pt-6 px-6 sm:px-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-[#FFFFFF]/90 backdrop-blur-md border border-[#E5DEC9] text-[#B45309] text-[11px] font-mono font-bold px-3 py-1.5 rounded-full shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B45309]" />
            FEATURED PROJECT {activeIndex + 1} OF {heroProjects.length}
          </span>
          <span className="hidden sm:inline-flex text-[11px] font-mono text-[#3F3F46] bg-[#FFFFFF]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#E5DEC9]">
            {activeProject.location}
          </span>
        </div>

        {/* Carousel Prev/Next Navigation Controls */}
        <div className="flex items-center gap-1.5 bg-[#FFFFFF]/90 backdrop-blur-md border border-[#E5DEC9] rounded-full p-1 shadow-md">
          <button
            onClick={handlePrev}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#18181B] hover:text-[#B45309] hover:bg-[#F2ECE1] transition cursor-pointer"
            aria-label="Previous Project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono text-[#645E55] px-1 font-bold">
            0{activeIndex + 1} / 0{heroProjects.length}
          </span>
          <button
            onClick={handleNext}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#18181B] hover:text-[#B45309] hover:bg-[#F2ECE1] transition cursor-pointer"
            aria-label="Next Project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Center/Bottom Floating Active Project Highlight Card - compact & positioned downward to keep project image fully visible */}
      <div className="relative z-30 px-4 sm:px-8 mt-auto mb-3">
        <div 
          onClick={() => onSelectProject(activeProject.id)}
          className="max-w-md sm:max-w-lg bg-[#FFFFFF]/95 backdrop-blur-md border border-[#E2D9C8] hover:border-[#B45309] rounded-xl p-3.5 sm:p-4 shadow-lg transition-all duration-300 cursor-pointer group/card hover:scale-[1.01]"
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider uppercase text-[#B45309] bg-[#FEF3C7] border border-[#F59E0B]/40 px-2 py-0.5 rounded">
              {activeProject.badge}
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
              {activeProject.status} Scheme
            </span>
          </div>

          <h2 className="text-base sm:text-lg md:text-xl font-extrabold text-[#18181B] uppercase tracking-tight group-hover/card:text-[#B45309] transition mb-1 leading-snug">
            {activeProject.title}
          </h2>

          <p className="text-[11px] sm:text-xs text-[#3F3F46] leading-relaxed mb-2.5 line-clamp-2">
            {activeProject.summary}
          </p>

          {/* Quick Metrics Bar inside Floating Card */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-[#E5DEC9] text-[11px]">
            <div>
              <span className="block text-[9px] font-mono text-[#645E55] uppercase">Scale / Height</span>
              <span className="font-bold text-[#18181B] font-mono">{activeProject.statPrimary}</span>
            </div>
            <div>
              <span className="block text-[9px] font-mono text-[#645E55] uppercase">Key Spec</span>
              <span className="font-bold text-[#B45309] font-mono">{activeProject.statSecondary}</span>
            </div>
            <div className="hidden sm:flex flex-col justify-center items-end">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#B45309] group-hover/card:underline transition">
                Full Spec <ExternalLink className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Thumbnail Card Stack Strip */}
      <div className="relative z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E5DEC9] px-6 sm:px-10 py-3.5">
        <div className="flex items-center justify-between gap-4 mb-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#645E55] flex items-center gap-1.5 font-bold">
            <Layers className="w-3.5 h-3.5 text-[#B45309]" />
            SELECT PROJECT CARD TO INSPECT:
          </span>
          <span className="text-[10px] font-mono text-[#645E55] hidden sm:inline">
            Click any card to switch view
          </span>
        </div>

        {/* Thumbnails Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {heroProjects.map((proj, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={proj.id}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-xl overflow-hidden text-left p-1.5 sm:p-2 transition-all duration-300 border cursor-pointer ${
                  isSelected 
                    ? 'bg-[#FFFFFF] border-[#B45309] ring-2 ring-[#B45309]/30 shadow-md scale-[1.02]' 
                    : 'bg-[#F2ECE1]/80 border-[#E2D9C8] hover:border-[#B45309] opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden shrink-0 border border-[#E2D9C8] bg-white">
                    <img src={proj.heroImage} alt={proj.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 hidden md:block">
                    <span className="block text-[11px] font-bold text-[#18181B] truncate">
                      {proj.title.split(',')[0]}
                    </span>
                    <span className="block text-[10px] font-mono text-[#B45309] font-bold truncate">
                      {proj.statPrimary}
                    </span>
                  </div>
                </div>

                {/* Progress bar line beneath active card */}
                {isSelected && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B45309]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
