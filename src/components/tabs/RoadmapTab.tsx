'use client';

import { ProjectData } from '@/data/projects';
import { CheckCircle2, Clock, Circle } from 'lucide-react';

interface Props {
  project: ProjectData;
}

const statusConfig: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; lineColor: string }> = {
  'Completed': { icon: CheckCircle2, color: 'text-green-400', lineColor: 'bg-green-500/50' },
  'In Progress': { icon: Clock, color: 'text-cyan-400', lineColor: 'bg-cyan-500/50' },
  'Planned': { icon: Circle, color: 'text-slate-500', lineColor: 'bg-slate-600/50' },
};

export function RoadmapTab({ project }: Props) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h3 className="text-base sm:text-lg font-semibold text-white">Implementation Roadmap</h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5 sm:mt-1">Phased approach from POC to production.</p>
      </div>

      <div className="space-y-1">
        {project.roadmap.map((phase, i) => {
          const config = statusConfig[phase.status] || statusConfig['Planned'];
          const Icon = config.icon;
          const isLast = i === project.roadmap.length - 1;

          return (
            <div key={phase.phase} className="flex gap-3 sm:gap-4">
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 ${
                  phase.status === 'In Progress' ? 'bg-cyan-500/10 border border-cyan-500/30' :
                  phase.status === 'Completed' ? 'bg-green-500/10 border border-green-500/30' :
                  'bg-slate-500/10 border border-slate-500/30'
                }`}>
                  <Icon className={`w-3 h-3 sm:w-4 sm:h-4 ${config.color}`} />
                </div>
                {!isLast && <div className={`w-0.5 flex-1 min-h-[40px] sm:min-h-[60px] ${config.lineColor}`} />}
              </div>

              {/* Content */}
              <div className="pb-4 sm:pb-8 flex-1 min-w-0">
                <div className="glass-card p-3 sm:p-5">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3 flex-wrap">
                    <span className="text-[10px] sm:text-xs font-mono text-slate-500">{phase.phase}</span>
                    <h4 className="text-xs sm:text-sm font-semibold text-white">{phase.title}</h4>
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-medium ${
                      phase.status === 'In Progress' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' :
                      phase.status === 'Completed' ? 'bg-green-500/10 text-green-400 border border-green-500/30' :
                      'bg-slate-500/10 text-slate-400 border border-slate-500/30'
                    }`}>
                      {phase.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                    {phase.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                        <div className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full shrink-0 ${
                          phase.status === 'In Progress' ? 'bg-cyan-400' :
                          phase.status === 'Completed' ? 'bg-green-400' :
                          'bg-slate-600'
                        }`} />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
