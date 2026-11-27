import React, { useState } from 'react';
import { 
  MapPin, 
  ArrowRight, 
  SlidersHorizontal
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/siteData';
import type { CaseStudy } from '../data/siteData';

export const LuxuryProjectGallery: React.FC<{ onSelectProject: (id: string) => void }> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Completed' | 'Current'>('All');
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.status === activeFilter);

  return (
    <div className="space-y-12">
      {/* Interactive Before / After Engineering Split Slider */}
      <div className="p-6 md:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E2D9C8] shadow-[0_8px_24px_rgba(28,25,23,0.06)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
          <div>
            <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#B45309] font-bold mb-2">Technical Case Study Visualizer</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#18181B] tracking-tight">
              Precision Engineering: Steel Rig vs Finished Superstructure
            </h3>
            <p className="text-sm text-[#3F3F46] max-w-xl mt-1">
              Drag horizontally to inspect high-tolerance slipform reinforcement fixing versus completed residential towers.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#18181B] bg-[#FAF7F2] px-3.5 py-1.5 rounded-full border border-[#E5DEC9]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#B45309]" /> Drag to inspect
          </div>
        </div>

        {/* Split Image Canvas */}
        <div className="relative h-80 sm:h-96 md:h-[420px] rounded-2xl overflow-hidden select-none border border-[#E2D9C8] shadow-sm">
          {/* Base Image: Superstructure (X1 Media City Towers) */}
          <img 
            src="/assets/x1-1024x777.jpg" 
            alt="Completed Twin Towers" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="absolute top-4 right-4 bg-[#18181B]/85 backdrop-blur px-3 py-1.5 rounded-full border border-white/20 text-xs font-semibold text-white">
            Finished Superstructure (550 Units)
          </div>

          {/* Overlay Image: Slipform Rig & Steel Fixing clipped by slider */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <div className="absolute inset-0 w-full h-full min-w-full">
              <img 
                src="/assets/page_2_asset_1.jpg" 
                alt="Slipform Steelwork In-Progress" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-4 left-4 bg-[#B45309] backdrop-blur px-3 py-1.5 rounded-full border border-white/20 text-xs font-semibold text-white whitespace-nowrap">
              Slipform Climbing Stage
            </div>
          </div>

          {/* Draggable Divider Line */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 cursor-ew-resize flex items-center justify-center"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-8 h-8 rounded-full bg-white shadow-md border-2 border-[#18181B] flex items-center justify-center -ml-3.5">
              <span className="text-[10px] font-bold text-[#18181B]">⇄</span>
            </div>
          </div>

          {/* Range input */}
          <input 
            type="range" 
            min="5" 
            max="95" 
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            aria-label="Engineering progress comparison slider"
          />
        </div>

        <div className="flex justify-between items-center text-xs text-[#645E55] font-mono-tech mt-3 px-1">
          <span>◀ In-Progress Slipform Rig</span>
          <span>Completed Towers ▶</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E5DEC9]">
        <div>
          <h3 className="text-xl font-bold text-[#18181B]">Verified Case Studies Archive</h3>
          <p className="text-xs text-[#645E55]">Tier-1 commercial, residential, education, and civil contracts delivered across the UK.</p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-[#F2ECE1] rounded-full border border-[#E5DEC9] self-start sm:self-auto">
          {(['All', 'Completed', 'Current'] as const).map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeFilter === filter 
                  ? 'bg-[#B45309] text-white shadow-sm' 
                  : 'text-[#645E55] hover:text-[#18181B]'
              }`}
            >
              {filter} Projects ({filter === 'All' ? PROJECTS_DATA.length : PROJECTS_DATA.filter(p => p.status === filter).length})
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Architectural Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project: CaseStudy) => (
          <div 
            key={project.id}
            onClick={() => onSelectProject(project.id)}
            className="group cursor-pointer flex flex-col bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309]/50 rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 shadow-[0_4px_16px_rgba(28,25,23,0.05)]"
          >
            {/* Card Hero Image */}
            <div className="relative h-56 overflow-hidden bg-[#F2ECE1]">
              <img 
                src={project.heroImage} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/80 via-transparent to-transparent opacity-60" />
              
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase ${
                  project.status === 'Completed' 
                    ? 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] shadow-xs' 
                    : 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] shadow-xs'
                }`}>
                  {project.status}
                </span>
              </div>

              {project.client && (
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[11px] font-mono-tech text-slate-100 block truncate font-medium">{project.client}</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#B45309] mb-2 font-mono font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>{project.location}</span>
                </div>

                <h4 className="text-lg font-bold text-[#18181B] group-hover:text-[#B45309] transition line-clamp-1 mb-2">
                  {project.title}
                </h4>

                <p className="text-xs text-[#3F3F46] line-clamp-2 leading-relaxed mb-4">
                  {project.summary}
                </p>
              </div>

              <div>
                {/* Technical Metric pill */}
                <div className="p-2.5 rounded-lg bg-[#FAF7F2] border border-[#E5DEC9] mb-4 flex items-center justify-between text-xs">
                  <span className="font-mono-tech text-[#645E55]">{project.duration || project.sector}</span>
                  <span className="font-bold text-[#B45309]">{project.technicalMetrics[0]?.value || 'Turnkey Package'}</span>
                </div>

                <div className="pt-2 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-semibold text-[#18181B] group-hover:text-[#B45309]">
                  <span>View Case Study Specification</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition text-[#B45309]" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
