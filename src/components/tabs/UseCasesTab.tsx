'use client';

import { useState } from 'react';
import { ProjectData } from '@/data/projects';
import { MessageSquare, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  project: ProjectData;
}

export function UseCasesTab({ project }: Props) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg font-semibold text-white">Interactive Use Cases</h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5 sm:mt-1">Click a use case to explore the agent execution flow.</p>
      </div>

      {project.useCases.map((uc, i) => (
        <div key={i} className="glass-card overflow-hidden">
          {/* Header */}
          <button
            onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
            className="w-full flex items-center justify-between p-3 sm:p-5 hover:bg-[#1f2847]/50 transition-colors"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
              </div>
              <div className="text-left">
                <h4 className="text-xs sm:text-sm font-medium text-white">{uc.name}</h4>
                <p className="text-[10px] sm:text-xs text-slate-500">{uc.description}</p>
              </div>
            </div>
            {expandedIndex === i ? (
              <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
            )}
          </button>

          {/* Expanded Content */}
          {expandedIndex === i && (
            <div className="px-3 sm:px-5 pb-3 sm:pb-5 border-t border-[#2a3555]/50 pt-3 sm:pt-4 space-y-3 sm:space-y-4">
              {/* User Request */}
              <div className="p-2.5 sm:p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                <div className="text-[10px] sm:text-xs text-blue-400 font-medium mb-1">User Request</div>
                <p className="text-xs sm:text-sm text-white italic">&ldquo;{uc.userRequest}&rdquo;</p>
              </div>

              {/* Agent Steps */}
              <div>
                <div className="text-[10px] sm:text-xs text-slate-400 font-medium mb-2 sm:mb-3">Agent Execution</div>
                <div className="space-y-1.5 sm:space-y-2">
                  {uc.agentSteps.map((step, si) => (
                    <div key={si} className="flex items-center gap-2">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center shrink-0">
                        <span className="text-[8px] sm:text-[10px] text-green-400 font-medium">{si + 1}</span>
                      </div>
                      <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-slate-600 shrink-0" />
                      <span className="text-xs sm:text-sm text-slate-300">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Result */}
              <div className="p-2.5 sm:p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                <div className="text-[10px] sm:text-xs text-green-400 font-medium mb-1">Result</div>
                <p className="text-xs sm:text-sm text-slate-300">{uc.result}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
