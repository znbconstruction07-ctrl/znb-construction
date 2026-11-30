import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  ArrowRight, 
  Layers, 
  CheckCircle2, 
  ChevronRight,
  Sparkles,
  SlidersHorizontal,
  LayoutGrid,
  Trophy
} from 'lucide-react';
import { PROJECTS_DATA, type CaseStudy } from '../data/siteData';

interface HomeProjectsShowcaseProps {
  onSelectProject: (id: string) => void;
  onViewAllProjects: () => void;
}

export const HomeProjectsShowcase: React.FC<HomeProjectsShowcaseProps> = ({
  onSelectProject,
  onViewAllProjects,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'slipform' | 'rc-frame' | 'high-rise'>('all');
  const [layoutMode, setLayoutMode] = useState<'bento' | 'masonry' | 'carousel'>('bento');

  // Filter projects based on activeTab
  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'slipform') {
      return (
        p.scopeOfWorks.some(s => s.toLowerCase().includes('slipform')) ||
        p.title.toLowerCase().includes('wembley') ||
        p.title.toLowerCase().includes('glasgow') ||
        p.title.toLowerCase().includes('rockingham')
      );
    }
    if (activeTab === 'rc-frame') {
      return (
        p.scopeOfWorks.some(s => s.toLowerCase().includes('rc') || s.toLowerCase().includes('frame') || s.toLowerCase().includes('slab')) ||
        p.title.toLowerCase().includes('media city') ||
        p.title.toLowerCase().includes('mecd') ||
        p.title.toLowerCase().includes('wirral')
      );
    }
    if (activeTab === 'high-rise') {
      return (
        p.technicalMetrics.some(m => m.label.toLowerCase().includes('height') || m.label.toLowerCase().includes('storey') || m.value.toLowerCase().includes('storey'))
      );
    }
    return true;
  });

  // Top featured hero project for the anchor spot in Bento
  const primaryHero = PROJECTS_DATA.find(p => p.id === 'rockingham-street-london') || PROJECTS_DATA[0];
  const secondaryLead = PROJECTS_DATA.find(p => p.id === 'watkin-road-wembley') || PROJECTS_DATA[1];
  const tertiaryLead = PROJECTS_DATA.find(p => p.id === 'india-street-glasgow') || PROJECTS_DATA[2];
  const quaternaryLead = PROJECTS_DATA.find(p => p.id === 'x1-media-city') || PROJECTS_DATA[3];
  const quinaryLead = PROJECTS_DATA.find(p => p.id === 'mecd-manchester') || PROJECTS_DATA[4];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] relative border-b border-[#E5DEC9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] border border-[#F59E0B]/50 text-[#92400E] text-xs font-mono font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#B45309]" /> Verified Engineering Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#18181B] tracking-tight uppercase">
              Featured Site Projects & Structural Delivery
            </h2>
            <p className="text-[#3F3F46] text-base sm:text-lg mt-3 max-w-2xl leading-relaxed">
              Explore authentic site photography, slipform climbing progress, and multi-storey reinforced concrete schemes delivered for Tier-1 UK contractors.
            </p>
          </div>

          {/* Right Controls: Layout Mode Switcher & View All Button */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Layout Switcher Pills */}
            <div className="flex items-center bg-[#F2ECE1] p-1 rounded-xl border border-[#E5DEC9] shadow-inner">
              <button
                onClick={() => setLayoutMode('bento')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  layoutMode === 'bento'
                    ? 'bg-[#B45309] text-white shadow-sm'
                    : 'text-[#645E55] hover:text-[#18181B]'
                }`}
                title="Bento Grid Layout"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Bento Grid</span>
              </button>
              <button
                onClick={() => setLayoutMode('masonry')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  layoutMode === 'masonry'
                    ? 'bg-[#B45309] text-white shadow-sm'
                    : 'text-[#645E55] hover:text-[#18181B]'
                }`}
                title="Architectural Cards"
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Editorial Cards</span>
              </button>
              <button
                onClick={() => setLayoutMode('carousel')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  layoutMode === 'carousel'
                    ? 'bg-[#B45309] text-white shadow-sm'
                    : 'text-[#645E55] hover:text-[#18181B]'
                }`}
                title="Horizontal Strip"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Scroll Deck</span>
              </button>
            </div>

            <button
              onClick={onViewAllProjects}
              className="bg-[#18181B] hover:bg-[#B45309] text-white font-bold text-xs py-2.5 px-4 rounded-xl uppercase tracking-wider flex items-center gap-2 cursor-pointer transition shadow-sm"
            >
              All Projects ({PROJECTS_DATA.length}) <ArrowRight className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-[#E5DEC9] scrollbar-none">
          {[
            { id: 'all', label: 'All Landmark Schemes', count: PROJECTS_DATA.length },
            { id: 'slipform', label: 'Vertical Slipform Cores', count: 3 },
            { id: 'rc-frame', label: 'RC Superstructures & Slabs', count: 4 },
            { id: 'high-rise', label: 'High-Rise Towers (20+ Storeys)', count: 4 },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-bold font-mono transition shrink-0 cursor-pointer flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] shadow-xs'
                  : 'bg-[#FFFFFF] text-[#645E55] border border-[#E2D9C8] hover:text-[#18181B] hover:border-[#B45309]'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                activeTab === tab.id ? 'bg-[#B45309] text-white' : 'bg-[#F2ECE1] text-[#3F3F46]'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* =========================================================================
            LAYOUT 1: HIGH-IMPACT ARCHITECTURAL BENTO GRID (Default)
           ========================================================================= */}
        {layoutMode === 'bento' && (
          <div className="space-y-6">
            {/* Bento Top Row: 1 Giant Feature Card (Col-span 8) + 1 Tall Card (Col-span 4) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* PRIMARY BENTO CARD: 24-Storey Rockingham Slipform Climb */}
              <div 
                onClick={() => onSelectProject(primaryHero.id)}
                className="lg:col-span-8 group relative bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-2xl overflow-hidden cursor-pointer shadow-lg transition-all duration-300 flex flex-col justify-between min-h-[460px]"
              >
                {/* Background Image with Zoom */}
                <div className="absolute inset-0">
                  <img 
                    src={primaryHero.heroImage} 
                    alt={primaryHero.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/75 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF]/90 via-[#FFFFFF]/35 to-transparent" />
                </div>

                {/* Top Badges */}
                <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#B45309] text-white font-mono font-bold text-xs uppercase px-3 py-1 rounded-md shadow-sm flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5" /> Featured Flagship
                    </span>
                    <span className="bg-[#FFFFFF]/95 text-[#18181B] border border-[#E5DEC9] font-mono text-xs px-3 py-1 rounded-md backdrop-blur shadow-xs">
                      {primaryHero.location}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-md bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] uppercase">
                    {primaryHero.status}
                  </span>
                </div>

                {/* Bottom Content & Metrics Strip */}
                <div className="relative z-10 p-6 sm:p-8 pt-0">
                  <div className="max-w-2xl">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#B45309] font-bold block mb-2">
                      Full Slipform Cycle • Adjacent to Live Rail
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#18181B] tracking-tight uppercase group-hover:text-[#B45309] transition mb-3">
                      {primaryHero.title}
                    </h3>
                    <p className="text-[#3F3F46] text-sm leading-relaxed mb-6 line-clamp-2">
                      {primaryHero.summary}
                    </p>

                    {/* Stat Badges in Bento */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] shadow-xs mb-4">
                      {primaryHero.technicalMetrics.slice(0, 4).map((metric, i) => (
                        <div key={i} className="border-l-2 border-[#B45309] pl-3">
                          <span className="block text-[10px] font-mono text-[#645E55] uppercase">{metric.label}</span>
                          <span className="text-xs sm:text-sm font-extrabold text-[#18181B] font-mono-tech">{metric.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-[#B45309] group-hover:underline transition">
                      <span>EXPLORE FULL CASE STUDY & PHOTOGRAPHY</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECONDARY BENTO CARD: Watkin Road Wembley */}
              <div 
                onClick={() => onSelectProject(secondaryLead.id)}
                className="lg:col-span-4 group relative bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-2xl overflow-hidden cursor-pointer shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo Stack Header — Full Uncropped View */}
                <div className="relative h-72 overflow-hidden bg-[#F2ECE1] flex items-center justify-center">
                  <img 
                    src={secondaryLead.heroImage} 
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none"
                  />
                  <img 
                    src={secondaryLead.heroImage} 
                    alt={secondaryLead.title}
                    className="relative z-10 w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  
                  <div className="absolute top-4 left-4 z-20 bg-[#FFFFFF]/95 backdrop-blur border border-[#E5DEC9] px-3 py-1 rounded text-xs font-mono text-[#18181B] font-bold shadow-xs">
                    {secondaryLead.location}
                  </div>
                  <div className="absolute top-4 right-4 z-20 bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] text-xs font-mono font-bold uppercase px-3 py-1 rounded">
                    {secondaryLead.status} Scheme
                  </div>

                  {/* Thumbnail gallery pill */}
                  <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between bg-[#FFFFFF]/95 backdrop-blur px-3 py-1.5 rounded-lg border border-[#E5DEC9] text-[11px] font-mono text-[#18181B] shadow-xs">
                    <span>HG Construction Package</span>
                    <span className="text-[#B45309] font-bold">27 & 21 Storeys</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-[#FFFFFF]">
                  <div>
                    <h3 className="text-xl font-bold text-[#18181B] group-hover:text-[#B45309] transition uppercase mb-2">
                      {secondaryLead.title}
                    </h3>
                    <p className="text-xs text-[#3F3F46] leading-relaxed line-clamp-3 mb-4">
                      {secondaryLead.summary}
                    </p>

                    <div className="space-y-2 mb-4">
                      {secondaryLead.scopeOfWorks.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-[#3F3F46]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:underline transition">
                    <span>INSPECT 27-STOREY SPECS</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Bottom Row: 3 Equal-Width Split Specialty Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* CARD 3: India Street Glasgow (3 Slipform Cores + Slabs) */}
              <div 
                onClick={() => onSelectProject(tertiaryLead.id)}
                className="group bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-2xl overflow-hidden cursor-pointer shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden bg-[#F2ECE1] flex items-center justify-center">
                  <img 
                    src={tertiaryLead.heroImage} 
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none"
                  />
                  <img 
                    src={tertiaryLead.heroImage} 
                    alt={tertiaryLead.title}
                    className="relative z-10 w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 z-20 bg-[#FFFFFF]/95 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-[#18181B] border border-[#E5DEC9] font-bold shadow-xs">
                    {tertiaryLead.location}
                  </div>
                  <span className="absolute bottom-3 left-3 z-20 bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/50 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase shadow-xs">
                    3 Cores • Watkin Jones Group
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between bg-[#FFFFFF]">
                  <div>
                    <h4 className="text-lg font-bold text-[#18181B] group-hover:text-[#B45309] transition uppercase mb-2">
                      {tertiaryLead.title}
                    </h4>
                    <p className="text-xs text-[#3F3F46] leading-relaxed line-clamp-2 mb-4">
                      {tertiaryLead.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-xs mb-4">
                      <div>
                        <span className="block text-[10px] font-mono text-[#645E55]">Total Scale</span>
                        <span className="font-bold text-[#18181B] font-mono">19 Storeys</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono text-[#645E55]">Vita Student</span>
                        <span className="font-bold text-[#B45309] font-mono">591 Beds</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:underline">
                    <span>VIEW RC PACKAGE DETAILS</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* CARD 4: X1 Media City Towers (Twin 27-Storey Superstructure) */}
              <div 
                onClick={() => onSelectProject(quaternaryLead.id)}
                className="group bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-2xl overflow-hidden cursor-pointer shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden bg-[#F2ECE1] flex items-center justify-center">
                  <img 
                    src={quaternaryLead.heroImage} 
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none"
                  />
                  <img 
                    src={quaternaryLead.heroImage} 
                    alt={quaternaryLead.title}
                    className="relative z-10 w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 z-20 bg-[#FFFFFF]/95 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-[#18181B] border border-[#E5DEC9] font-bold shadow-xs">
                    {quaternaryLead.location}
                  </div>
                  <span className="absolute bottom-3 left-3 z-20 bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/50 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase shadow-xs">
                    Twin Towers • Vermont
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between bg-[#FFFFFF]">
                  <div>
                    <h4 className="text-lg font-bold text-[#18181B] group-hover:text-[#B45309] transition uppercase mb-2">
                      {quaternaryLead.title}
                    </h4>
                    <p className="text-xs text-[#3F3F46] leading-relaxed line-clamp-2 mb-4">
                      {quaternaryLead.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-xs mb-4">
                      <div>
                        <span className="block text-[10px] font-mono text-[#645E55]">Concrete Placed</span>
                        <span className="font-bold text-[#18181B] font-mono">7,500 m³ PT</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono text-[#645E55]">Total Scale</span>
                        <span className="font-bold text-[#B45309] font-mono">550 Units</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:underline">
                    <span>VIEW TWIN TOWERS CASE STUDY</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* CARD 5: MECD Manchester */}
              <div 
                onClick={() => onSelectProject(quinaryLead.id)}
                className="group bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-2xl overflow-hidden cursor-pointer shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64 overflow-hidden bg-[#F2ECE1] flex items-center justify-center">
                  <img 
                    src={quinaryLead.heroImage} 
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none"
                  />
                  <img 
                    src={quinaryLead.heroImage} 
                    alt={quinaryLead.title}
                    className="relative z-10 w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 z-20 bg-[#FFFFFF]/95 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-[#18181B] border border-[#E5DEC9] font-bold shadow-xs">
                    {quinaryLead.location}
                  </div>
                  <span className="absolute bottom-3 left-3 z-20 bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/50 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase shadow-xs">
                    36,000 m³ Concrete • Laing O'Rourke
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between bg-[#FFFFFF]">
                  <div>
                    <h4 className="text-lg font-bold text-[#18181B] group-hover:text-[#B45309] transition uppercase mb-2">
                      {quinaryLead.title}
                    </h4>
                    <p className="text-xs text-[#3F3F46] leading-relaxed line-clamp-2 mb-4">
                      {quinaryLead.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-xs mb-4">
                      <div>
                        <span className="block text-[10px] font-mono text-[#645E55]">Steel Reinforcement</span>
                        <span className="font-bold text-[#18181B] font-mono">4,500+ Tonnes</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono text-[#645E55]">Total Floor Space</span>
                        <span className="font-bold text-[#B45309] font-mono">76,000 m²</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:underline">
                    <span>VIEW RESEARCH CAMPUS SPEC</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            LAYOUT 2: EDITORIAL MASONRY / ARCHITECTURAL CARDS WITH PHOTO MOSAIC
           ========================================================================= */}
        {layoutMode === 'masonry' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project: CaseStudy) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project.id)}
                className="group bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  {/* Photo with Overlay Badge — Full Uncropped View */}
                  <div className="relative h-72 overflow-hidden bg-[#F2ECE1] flex items-center justify-center">
                    <img
                      src={project.heroImage}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none"
                    />
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="relative z-10 w-full h-full object-contain p-2 transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    
                    <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                      <span className="bg-[#FFFFFF]/95 backdrop-blur px-2.5 py-1 rounded text-xs font-mono text-[#18181B] border border-[#E5DEC9] font-bold flex items-center gap-1 shadow-xs">
                        <MapPin className="w-3 h-3 text-[#B45309]" /> {project.location}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4 z-20">
                      <span className={`text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded shadow-xs ${
                        project.status === 'Current'
                          ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]'
                          : 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Client chip */}
                    {project.client && (
                      <div className="absolute bottom-3 left-3 bg-[#FFFFFF]/95 backdrop-blur px-3 py-1 rounded text-[11px] font-mono text-[#18181B] border border-[#E5DEC9] shadow-xs">
                        Client: <strong className="text-[#B45309]">{project.client}</strong>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6 bg-[#FFFFFF]">
                    <h3 className="text-xl font-bold text-[#18181B] group-hover:text-[#B45309] transition uppercase mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed line-clamp-3 mb-5">
                      {project.summary}
                    </p>

                    {/* Key Technical Metric Pills */}
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] mb-4">
                      {project.technicalMetrics.slice(0, 2).map((m, i) => (
                        <div key={i}>
                          <span className="block text-[10px] uppercase font-mono text-[#645E55]">{m.label}</span>
                          <span className="text-xs font-bold text-[#18181B] font-mono-tech">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Scope preview bullet */}
                    <div className="text-xs text-[#645E55] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                      <span className="truncate">{project.scopeOfWorks[0]}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-3 border-t border-[#E5DEC9] bg-[#FFFFFF] flex items-center justify-between text-xs font-bold text-[#B45309] group-hover:underline">
                  <span>INSPECT PROJECT CASE STUDY</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* =========================================================================
            LAYOUT 3: HORIZONTAL SCROLL DECK / PHOTOGRAPHIC STRIP
           ========================================================================= */}
        {layoutMode === 'carousel' && (
          <div className="space-y-6">
            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin snap-x snap-mandatory">
              {filteredProjects.map((project: CaseStudy) => (
                <div
                  key={project.id}
                  onClick={() => onSelectProject(project.id)}
                  className="min-w-[320px] sm:min-w-[420px] md:min-w-[460px] snap-start bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-72 overflow-hidden bg-[#F2ECE1] flex items-center justify-center">
                    <img
                      src={project.heroImage}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none"
                    />
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="relative z-10 w-full h-full object-contain p-2 transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <div className="absolute top-4 left-4 z-20 bg-[#FFFFFF]/95 backdrop-blur px-3 py-1 rounded text-xs font-mono text-[#18181B] border border-[#E5DEC9] font-bold shadow-xs">
                      {project.location}
                    </div>
                    <div className={`absolute top-4 right-4 z-20 text-xs font-mono font-bold uppercase px-3 py-1 rounded shadow-xs ${
                      project.status === 'Current' ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]' : 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]'
                    }`}>
                      {project.status}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between bg-[#FFFFFF]">
                    <div>
                      {project.client && (
                        <span className="text-[11px] font-mono text-[#B45309] font-bold uppercase tracking-wider block mb-1">
                          {project.client}
                        </span>
                      )}
                      <h3 className="text-xl font-bold text-[#18181B] uppercase mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#3F3F46] line-clamp-3 mb-4 leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] text-xs mb-4">
                        {project.technicalMetrics.slice(0, 2).map((m, i) => (
                          <div key={i}>
                            <span className="block text-[10px] font-mono text-[#645E55]">{m.label}</span>
                            <span className="font-bold text-[#18181B] font-mono truncate block">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-bold text-[#B45309]">
                      <span>VIEW PROJECT DETAILS</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#645E55] font-mono text-center">
              ← Drag or scroll horizontally to explore all projects →
            </p>
          </div>
        )}

        {/* INTERACTIVE PHOTOGRAPHY GALLERIES CALLOUT (Rockingham Step-by-Step Climb Preview) */}
        <div className="mt-16 p-8 rounded-2xl bg-[#F2ECE1] border border-[#E5DEC9] shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#B45309] font-bold mb-2">
                On-Site Photography & Rig Progress
              </span>
              <h3 className="text-2xl font-extrabold text-[#18181B] uppercase tracking-tight mb-2">
                Real Project Progress: Rig Assembly, Climb, and Dismantling
              </h3>
              <p className="text-[#3F3F46] text-xs sm:text-sm leading-relaxed">
                We document each critical structural milestone. View high-resolution ground-level hydraulic rig assembly, 24-hour continuous concrete climbing, and crane-assisted dismantling on live UK schemes.
              </p>
            </div>

            {/* Micro thumbnail strip */}
            <div className="flex items-center gap-3 overflow-x-auto py-2">
              {[
                { img: '/assets/rockingham/01_Hero_Slipform_Progress.webp', label: 'Continuous Climb' },
                { img: '/assets/rockingham/02_Rig_Assembly.webp', label: 'Ground Rig Setup' },
                { img: '/assets/rockingham/05_Slipform_Climb.webp', label: 'Level 14 Ascent' },
                { img: '/assets/rockingham/07_Rig_Dismantling.webp', label: 'Controlled Dismantle' },
              ].map((thumb, idx) => (
                <div 
                  key={idx}
                  onClick={() => onSelectProject('rockingham-street-london')}
                  className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-[#E2D9C8] hover:border-[#B45309] cursor-pointer shrink-0 transition-transform hover:scale-105 shadow-sm bg-white"
                  title={thumb.label}
                >
                  <img src={thumb.img} alt={thumb.label} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#18181B]/20 group-hover:bg-transparent transition-colors" />
                  <div className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-mono text-white bg-[#18181B]/85 px-1 py-0.5 rounded text-center truncate">
                    {thumb.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
