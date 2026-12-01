import React, { useState } from 'react';
import { 
  MapPin, 
  ArrowRight
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/siteData';
import type { CaseStudy } from '../data/siteData';
import { motion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

export const LuxuryProjectGallery: React.FC<{ onSelectProject: (id: string) => void }> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Completed' | 'Current'>('All');

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.status === activeFilter);

  return (
    <div className="space-y-12">
      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
        {filteredProjects.map((project: CaseStudy, index: number) => (
          <motion.div 
            key={project.id}
            data-cursor="VIEW PROJECT"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.3), ease: ARCHITECTURAL_EASE }}
            onClick={() => onSelectProject(project.id)}
            className="group cursor-pointer flex flex-col bg-[#FFFFFF] border border-[#E2D9C8] hover:border-[#B45309]/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-[0_4px_16px_rgba(28,25,23,0.05)] hover:shadow-[0_16px_36px_rgba(28,25,23,0.09)]"
          >
            {/* Card Hero Image — Full Uncropped View */}
            <div className="relative h-72 sm:h-80 overflow-hidden bg-[#F2ECE1] flex items-center justify-center">
              {/* Soft ambient fill so portrait/landscape photos fit harmoniously without empty bars */}
              <img 
                src={project.heroImage} 
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-30 pointer-events-none" 
              />
              <img 
                src={project.heroImage} 
                alt={project.title}
                className="relative z-10 w-full h-full object-contain p-2 group-hover:scale-[1.03] transition duration-500" 
              />
              
              <div className="absolute top-3 left-3 z-20 flex gap-2">
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase ${
                  project.status === 'Completed' 
                    ? 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] shadow-xs' 
                    : 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] shadow-xs'
                }`}>
                  {project.status}
                </span>
              </div>

              {project.client && (
                <div className="absolute bottom-3 left-3 z-20 max-w-[calc(100%-1.5rem)]">
                  <span className="text-[11px] font-mono-tech text-[#18181B] bg-[#FFFFFF]/90 backdrop-blur-sm border border-[#E5DEC9] px-2.5 py-1 rounded-md block truncate font-semibold shadow-xs">
                    {project.client}
                  </span>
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

                <h4 className="text-lg font-bold text-[#18181B] group-hover:text-[#B45309] transition mb-2">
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
          </motion.div>
        ))}
      </div>
    </div>
  );
};
