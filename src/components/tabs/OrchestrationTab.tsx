'use client';

import { useState, useEffect } from 'react';
import { ProjectData } from '@/data/projects';
import { Play, CheckCircle2, Clock, Loader2 } from 'lucide-react';

interface Props {
  project: ProjectData;
}

export function OrchestrationTab({ project }: Props) {
  const [runningStep, setRunningStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setRunningStep(-1);
    setIsRunning(false);
  }, [project.key]);

  useEffect(() => {
    if (!isRunning) return;
    if (runningStep >= project.executionSteps.length - 1) {
      setIsRunning(false);
      return;
    }
    const duration = parseInt(project.executionSteps[runningStep + 1]?.duration || '500');
    const timer = setTimeout(() => {
      setRunningStep((prev) => prev + 1);
    }, Math.max(400, Math.min(duration * 2, 1500)));
    return () => clearTimeout(timer);
  }, [isRunning, runningStep, project.executionSteps]);

  const startDemo = () => {
    setRunningStep(0);
    setIsRunning(true);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Key Statement */}
      <div className="glass-card p-4 sm:p-6 border-l-4 border-l-cyan-500">
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <span className="text-cyan-400 font-medium">Core Principle: </span>
          The LLM is the <span className="text-white font-medium">reasoning component</span>. 
          LangGraph <span className="text-white font-medium">controls the workflow</span>.
        </p>
      </div>

      {/* Execution Timeline */}
      <div className="glass-card p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white">Execution Timeline</h3>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">How the agent thinks and executes</p>
          </div>
          <button
            onClick={startDemo}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-medium hover:bg-cyan-500/20 transition-colors disabled:opacity-50 self-start sm:self-auto"
          >
            <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Run Agent Demo
          </button>
        </div>

        <div className="space-y-2 sm:space-y-3">
          {project.executionSteps.map((step, i) => {
            const isComplete = i < runningStep;
            const isCurrent = i === runningStep;
            const isPending = i > runningStep;

            return (
              <div
                key={i}
                className={`flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-lg transition-all ${
                  isCurrent
                    ? 'bg-cyan-500/10 border border-cyan-500/30'
                    : isComplete
                    ? 'bg-green-500/5 border border-green-500/20'
                    : 'bg-[#111827]/30 border border-transparent'
                }`}
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0">
                  {isComplete ? (
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 animate-spin" />
                  ) : (
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs sm:text-sm font-medium ${
                    isCurrent ? 'text-cyan-300' : isComplete ? 'text-green-300' : 'text-slate-500'
                  }`}>
                    {step.label}
                  </div>
                  <div className="text-[10px] sm:text-xs text-slate-500">{step.detail}</div>
                </div>
                <div className={`text-[10px] sm:text-xs font-mono shrink-0 ${
                  isPending ? 'text-slate-600' : 'text-slate-400'
                }`}>
                  {step.duration}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Architecture Flow */}
      <div className="glass-card p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">Orchestration Architecture</h4>
        <div className="text-[10px] sm:text-xs text-slate-400 space-y-0.5 sm:space-y-1 font-mono bg-[#0a0e1a] p-3 sm:p-4 rounded-lg border border-[#2a3555] overflow-x-auto">
          <p className="text-blue-400">User / Trigger</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-cyan-400">Supervisor / Orchestrator</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-cyan-400">Intent / Task Understanding</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-purple-400">Specialized Agent</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-purple-400">MCP / Tools / APIs</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-amber-400">State / Validation</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-amber-400">Decision</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-amber-400">Loop / Retry / Human Approval</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-green-400">Final Action</p>
          <p className="text-slate-600">     ↓</p>
          <p className="text-green-400">Response / Publication</p>
        </div>
      </div>

      {/* Key Terminology */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        {[
          { term: 'Supervisor', desc: 'Orchestrates task routing' },
          { term: 'Nodes', desc: 'Processing steps in the graph' },
          { term: 'Edges', desc: 'Connections defining flow' },
          { term: 'Conditional Routing', desc: 'Dynamic path selection' },
          { term: 'Checkpoints', desc: 'Saved state for recovery' },
          { term: 'Memory', desc: 'Persistent context' },
        ].map((item) => (
          <div key={item.term} className="glass-card p-2.5 sm:p-3">
            <div className="text-[10px] sm:text-xs font-medium text-cyan-400">{item.term}</div>
            <div className="text-[9px] sm:text-xs text-slate-500 mt-0.5">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
