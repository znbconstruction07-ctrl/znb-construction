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
    <section className="py-20 sm:py-28 bg-[#0b0d14] relative border-b border-slate-800/80 overflow-hidden">
      {/* Background Architectural Accent Lines */}
      <div className="absolute inset-0 bg-radial-[at_top_right] from-blue-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute -top-40 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/60 text-[#8FB8FF] text-xs font-mono uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Verified Engineering Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
              Featured Site Projects & Structural Delivery
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mt-3 max-w-2xl leading-relaxed">
              Explore authentic site photography, slipform climbing progress, and multi-storey reinforced concrete schemes delivered for Tier-1 UK contractors.
            </p>
          </div>

          {/* Right Controls: Layout Mode Switcher & View All Button */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Layout Switcher Pills */}
            <div className="flex items-center bg-[#111624] p-1 rounded-xl border border-slate-800 shadow-inner">
              <button
                onClick={() => setLayoutMode('bento')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                  layoutMode === 'bento'
                    ? 'bg-[#2F6FDE] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Bento Grid Layout"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Bento Grid</span>
              </button>
              <button
                onClick={() => setLayoutMode('masonry')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                  layoutMode === 'masonry'
                    ? 'bg-[#2F6FDE] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Architectural Cards"
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Editorial Cards</span>
              </button>
              <button
                onClick={() => setLayoutMode('carousel')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                  layoutMode === 'carousel'
                    ? 'bg-[#2F6FDE] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Horizontal Strip"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Scroll Deck</span>
              </button>
            </div>

            <button
              onClick={onViewAllProjects}
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-bold text-xs py-2.5 px-4 rounded-xl uppercase tracking-wider flex items-center gap-2 cursor-pointer transition"
            >
              All Projects ({PROJECTS_DATA.length}) <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
            </button>
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-slate-800/80 scrollbar-none">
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
                  ? 'bg-blue-600/20 text-[#8FB8FF] border border-blue-500/50 shadow-sm'
                  : 'bg-[#111624] text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTab === tab.id ? 'bg-[#2F6FDE] text-white' : 'bg-slate-800 text-slate-400'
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
                className="lg:col-span-8 group relative bg-[#111624] border border-slate-800 hover:border-blue-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-300 flex flex-col justify-between min-h-[460px]"
              >
                {/* Background Image with Zoom & Dark Gradient */}
                <div className="absolute inset-0">
                  <img 
                    src={primaryHero.heroImage} 
                    alt={primaryHero.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d14] via-[#0b0d14]/60 to-transparent opacity-95" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d14]/90 via-transparent to-transparent" />
                </div>

                {/* Top Badges */}
                <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#2F6FDE] text-white font-mono font-bold text-xs uppercase px-3 py-1 rounded-md shadow-md flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5" /> Featured Flagship
                    </span>
                    <span className="bg-slate-900/90 text-slate-200 border border-slate-700 font-mono text-xs px-3 py-1 rounded-md backdrop-blur">
                      {primaryHero.location}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase">
                    {primaryHero.status}
                  </span>
                </div>

                {/* Bottom Content & Metrics Strip */}
                <div className="relative z-10 p-6 sm:p-8 pt-0">
                  <div className="max-w-2xl">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#8FB8FF] font-semibold block mb-2">
                      Full Slipform Cycle • Adjacent to Live Rail
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight uppercase group-hover:text-[#8FB8FF] transition mb-3">
                      {primaryHero.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6 line-clamp-2">
                      {primaryHero.summary}
                    </p>

                    {/* Stat Badges in Bento */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 backdrop-blur mb-4">
                      {primaryHero.technicalMetrics.slice(0, 4).map((metric, i) => (
                        <div key={i} className="border-l-2 border-blue-500/60 pl-3">
                          <span className="block text-[10px] font-mono text-slate-400 uppercase">{metric.label}</span>
                          <span className="text-xs sm:text-sm font-extrabold text-white font-mono-tech">{metric.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-[#8FB8FF] group-hover:text-white transition">
                      <span>EXPLORE FULL CASE STUDY & PHOTOGRAPHY</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECONDARY BENTO CARD: Watkin Road Wembley (Vertical Card with Multi-Photo Stack) */}
              <div 
                onClick={() => onSelectProject(secondaryLead.id)}
                className="lg:col-span-4 group relative bg-[#111624] border border-slate-800 hover:border-blue-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Photo Stack Header */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={secondaryLead.heroImage} 
                    alt={secondaryLead.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/30 to-transparent" />
                  
                  <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur border border-slate-700 px-3 py-1 rounded text-xs font-mono text-white">
                    {secondaryLead.location}
                  </div>
                  <div className="absolute top-4 right-4 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold uppercase px-3 py-1 rounded">
                    {secondaryLead.status} Scheme
                  </div>

                  {/* Thumbnail gallery pill */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-slate-950/80 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300">
                    <span>HG Construction Package</span>
                    <span className="text-[#8FB8FF] font-bold">27 & 21 Storeys</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#8FB8FF] transition uppercase mb-2">
                      {secondaryLead.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-4">
                      {secondaryLead.summary}
                    </p>

                    <div className="space-y-2 mb-4">
                      {secondaryLead.scopeOfWorks.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8FB8FF] shrink-0 mt-0.5" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-[#8FB8FF] group-hover:text-white transition">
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
                className="group bg-[#111624] border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden cursor-pointer shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={tertiaryLead.heroImage} 
                    alt={tertiaryLead.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                  <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-white border border-slate-700">
                    {tertiaryLead.location}
                  </div>
                  <span className="absolute bottom-3 left-3 bg-blue-950/80 text-[#8FB8FF] border border-blue-800 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase">
                    3 Cores • Watkin Jones Group
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#8FB8FF] transition uppercase mb-2">
                      {tertiaryLead.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4">
                      {tertiaryLead.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs mb-4">
                      <div>
                        <span className="block text-[10px] font-mono text-slate-400">Total Scale</span>
                        <span className="font-bold text-white font-mono">19 Storeys</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono text-slate-400">Vita Student</span>
                        <span className="font-bold text-[#8FB8FF] font-mono">591 Beds</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-[#8FB8FF] group-hover:text-white">
                    <span>VIEW RC PACKAGE DETAILS</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* CARD 4: X1 Media City Towers (Twin 27-Storey Superstructure) */}
              <div 
                onClick={() => onSelectProject(quaternaryLead.id)}
                className="group bg-[#111624] border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden cursor-pointer shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={quaternaryLead.heroImage} 
                    alt={quaternaryLead.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                  <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-white border border-slate-700">
                    {quaternaryLead.location}
                  </div>
                  <span className="absolute bottom-3 left-3 bg-blue-950/80 text-[#8FB8FF] border border-blue-800 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase">
                    Twin Towers • Vermont
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#8FB8FF] transition uppercase mb-2">
                      {quaternaryLead.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4">
                      {quaternaryLead.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs mb-4">
                      <div>
                        <span className="block text-[10px] font-mono text-slate-400">Concrete Placed</span>
                        <span className="font-bold text-white font-mono">7,500 m³ PT</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono text-slate-400">Total Scale</span>
                        <span className="font-bold text-[#8FB8FF] font-mono">550 Units</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-[#8FB8FF] group-hover:text-white">
                    <span>VIEW TWIN TOWERS CASE STUDY</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

              {/* CARD 5: MECD Manchester (£35m Expanded/Laing O'Rourke Contract) */}
              <div 
                onClick={() => onSelectProject(quinaryLead.id)}
                className="group bg-[#111624] border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden cursor-pointer shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={quinaryLead.heroImage} 
                    alt={quinaryLead.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/40 to-transparent" />
                  <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded text-[11px] font-mono text-white border border-slate-700">
                    {quinaryLead.location}
                  </div>
                  <span className="absolute bottom-3 left-3 bg-blue-950/80 text-[#8FB8FF] border border-blue-800 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase">
                    36,000 m³ Concrete • Laing O'Rourke
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#8FB8FF] transition uppercase mb-2">
                      {quinaryLead.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4">
                      {quinaryLead.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs mb-4">
                      <div>
                        <span className="block text-[10px] font-mono text-slate-400">Steel Reinforcement</span>
                        <span className="font-bold text-white font-mono">4,500+ Tonnes</span>
                      </div>
                      <div>
                        <span className="block text-[10px] font-mono text-slate-400">Total Floor Space</span>
                        <span className="font-bold text-[#8FB8FF] font-mono">76,000 m²</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-[#8FB8FF] group-hover:text-white">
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
                className="group bg-[#111624] border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden cursor-pointer shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  {/* Photo with Overlay Badge */}
                  <div className="relative h-64 overflow-hidden bg-slate-900">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-[#111624]/20 to-transparent" />
                    
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded text-xs font-mono text-white border border-slate-700 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#8FB8FF]" /> {project.location}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className={`text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded ${
                        project.status === 'Current'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Client chip */}
                    {project.client && (
                      <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur px-3 py-1 rounded text-[11px] font-mono text-slate-300 border border-slate-800">
                        Client: <strong className="text-white">{project.client}</strong>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#8FB8FF] transition uppercase mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3 mb-5">
                      {project.summary}
                    </p>

                    {/* Key Technical Metric Pills */}
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 mb-4">
                      {project.technicalMetrics.slice(0, 2).map((m, i) => (
                        <div key={i}>
                          <span className="block text-[10px] uppercase font-mono text-slate-400">{m.label}</span>
                          <span className="text-xs font-bold text-white font-mono-tech">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Scope preview bullet */}
                    <div className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#8FB8FF] shrink-0" />
                      <span className="truncate">{project.scopeOfWorks[0]}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-[#8FB8FF] group-hover:text-white">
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
                  className="min-w-[320px] sm:min-w-[420px] md:min-w-[460px] snap-start bg-[#111624] border border-slate-800 hover:border-blue-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111624] via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur px-3 py-1 rounded text-xs font-mono text-white border border-slate-700">
                      {project.location}
                    </div>
                    <div className="absolute top-4 right-4 bg-slate-900/90 text-[#8FB8FF] border border-blue-900/60 text-xs font-mono font-bold uppercase px-3 py-1 rounded">
                      {project.status}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {project.client && (
                        <span className="text-[11px] font-mono text-[#8FB8FF] uppercase tracking-wider block mb-1">
                          {project.client}
                        </span>
                      )}
                      <h3 className="text-xl font-bold text-white uppercase mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs mb-4">
                        {project.technicalMetrics.slice(0, 2).map((m, i) => (
                          <div key={i}>
                            <span className="block text-[10px] font-mono text-slate-400">{m.label}</span>
                            <span className="font-bold text-white font-mono truncate block">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-[#8FB8FF]">
                      <span>VIEW PROJECT DETAILS</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 font-mono text-center">
              ← Drag or scroll horizontally to explore all projects →
            </p>
          </div>
        )}

        {/* INTERACTIVE PHOTOGRAPHY GALLERIES CALLOUT (Rockingham Step-by-Step Climb Preview) */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-[#111624] via-[#0e1424] to-[#111624] border border-blue-900/40 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#8FB8FF] font-semibold mb-2">
                On-Site Photography & Rig Progress
              </span>
              <h3 className="text-2xl font-extrabold text-white uppercase tracking-tight mb-2">
                Real Project Progress: Rig Assembly, Climb, and Dismantling
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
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
                  className="group relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-400 cursor-pointer shrink-0 transition-transform hover:scale-105"
                  title={thumb.label}
                >
                  <img src={thumb.img} alt={thumb.label} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/10 transition-colors" />
                  <div className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] font-mono text-white bg-slate-950/80 px-1 py-0.5 rounded text-center truncate">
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
