'use client';

import { ProjectData } from '@/data/projects';
import { Layers, Info } from 'lucide-react';

interface Props {
  project: ProjectData;
}

const categoryColors: Record<string, string> = {
  'AI / Orchestration': 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30',
  'Backend': 'from-green-500/20 to-emerald-500/20 border-green-500/30',
  'Frontend': 'from-purple-500/20 to-pink-500/20 border-purple-500/30',
  'Enterprise Integration': 'from-amber-500/20 to-orange-500/20 border-amber-500/30',
  'Infrastructure': 'from-slate-500/20 to-gray-500/20 border-slate-500/30',
};

export function TechStackTab({ project }: Props) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
        <h3 className="text-base sm:text-lg font-semibold text-white">Technology Stack</h3>
        <span className="px-2 py-0.5 text-[9px] sm:text-[10px] font-medium rounded border border-amber-500/30 bg-amber-500/10 text-amber-400 self-start">
          Proposed / POC Stack
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {Object.entries(project.techStack).map(([category, technologies]) => (
          <div key={category} className={`glass-card p-4 sm:p-5 bg-gradient-to-br ${categoryColors[category] || 'from-slate-500/20 to-gray-500/20 border-slate-500/30'}`}>
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-300" />
              <h4 className="text-xs sm:text-sm font-semibold text-white">{category}</h4>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs text-slate-300 bg-[#0a0e1a]/60 border border-[#2a3555]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 p-3 sm:p-4 rounded-lg bg-amber-500/5 border border-amber-500/20">
        <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 mt-0.5 shrink-0" />
        <p className="text-[10px] sm:text-xs text-amber-300/80">
          This represents the <span className="font-medium">proposed architecture</span>. 
          Not all components are implemented in the current POC phase.
        </p>
      </div>
    </div>
  );
}
