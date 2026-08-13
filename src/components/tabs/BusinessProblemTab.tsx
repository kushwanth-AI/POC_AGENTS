'use client';

import { ProjectData } from '@/data/projects';
import { XCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface Props {
  project: ProjectData;
}

export function BusinessProblemTab({ project }: Props) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Before/After Visual */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Current Problem */}
        <div className="glass-card p-4 sm:p-6 border-t-4 border-t-red-500/60">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
            <h3 className="text-base sm:text-lg font-semibold text-white">Current Problem</h3>
          </div>
          <div className="space-y-2 sm:space-y-3">
            {project.businessProblem.current.map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 sm:mt-2 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Proposed Solution */}
        <div className="glass-card p-4 sm:p-6 border-t-4 border-t-green-500/60">
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
            <h3 className="text-base sm:text-lg font-semibold text-white">Proposed Solution</h3>
          </div>
          <div className="space-y-2 sm:space-y-3">
            {project.businessProblem.proposed.map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 sm:mt-2 shrink-0" />
                <span className="text-xs sm:text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Before/After Flow */}
      <div className="glass-card p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6">Transformation Flow</h3>
        
        {/* Before */}
        <div className="mb-4 sm:mb-6">
          <div className="text-[10px] sm:text-xs font-medium text-red-400 uppercase tracking-wider mb-2 sm:mb-3">BEFORE — Manual Process</div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {['Employee', 'Multiple Systems', 'Manual Search', 'Manual Analysis', 'Manual Action'].map((step, i, arr) => (
              <div key={step} className="flex items-center gap-1.5 sm:gap-2">
                <div className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-[10px] sm:text-xs text-red-300">
                  {step}
                </div>
                {i < arr.length - 1 && <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-400/60" />}
              </div>
            ))}
          </div>
        </div>

        {/* After */}
        <div>
          <div className="text-[10px] sm:text-xs font-medium text-green-400 uppercase tracking-wider mb-2 sm:mb-3">AFTER — AI Agent Platform</div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {['Employee', 'AI Agent', 'LangGraph', 'MCP / Tools', 'Enterprise Systems', 'Action / Insight'].map((step, i, arr) => (
              <div key={step} className="flex items-center gap-1.5 sm:gap-2">
                <div className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-[10px] sm:text-xs text-green-300">
                  {step}
                </div>
                {i < arr.length - 1 && <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-400/60" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Statement */}
      <div className="glass-card p-4 sm:p-6 border-l-4 border-l-purple-500">
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <span className="text-purple-400 font-medium">Key Insight: </span>
          These AI Agents are <span className="text-white font-medium">not simple prompt → response systems</span>. 
          They are engineered workflows with supervisors, specialized agents, MCP tool connections, state management, 
          conditional routing, loops, validation, and human-in-the-loop controls — all orchestrated by LangGraph.
        </p>
      </div>
    </div>
  );
}
