'use client';

import { useState, useEffect, useCallback } from 'react';
import { ProjectData } from '@/data/projects';
import { Play, Pause, RotateCcw, Circle } from 'lucide-react';

interface Props {
  project: ProjectData;
}

const nodeColors: Record<string, { bg: string; border: string; text: string }> = {
  start: { bg: 'bg-blue-500/10', border: 'border-blue-500/40', text: 'text-blue-400' },
  process: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/40', text: 'text-cyan-400' },
  decision: { bg: 'bg-amber-500/10', border: 'border-amber-500/40', text: 'text-amber-400' },
  tool: { bg: 'bg-purple-500/10', border: 'border-purple-500/40', text: 'text-purple-400' },
  end: { bg: 'bg-green-500/10', border: 'border-green-500/40', text: 'text-green-400' },
  parallel: { bg: 'bg-pink-500/10', border: 'border-pink-500/40', text: 'text-pink-400' },
};

export function LangGraphTab({ project }: Props) {
  const [activeNodeIndex, setActiveNodeIndex] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const resetDemo = useCallback(() => {
    setActiveNodeIndex(-1);
    setIsRunning(false);
  }, []);

  useEffect(() => {
    resetDemo();
  }, [project.key, resetDemo]);

  useEffect(() => {
    if (!isRunning) return;
    if (activeNodeIndex >= project.graphNodes.length - 1) {
      setIsRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      setActiveNodeIndex((prev) => prev + 1);
    }, 800);
    return () => clearTimeout(timer);
  }, [isRunning, activeNodeIndex, project.graphNodes.length]);

  const handleStart = () => {
    if (activeNodeIndex >= project.graphNodes.length - 1) {
      setActiveNodeIndex(0);
    } else if (activeNodeIndex === -1) {
      setActiveNodeIndex(0);
    }
    setIsRunning(true);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white">LangGraph Workflow Visualization</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 sm:mt-1">Interactive graph showing agent orchestration flow.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-medium hover:bg-green-500/20 transition-colors disabled:opacity-50"
          >
            <Play className="w-3 h-3" /> Run
          </button>
          <button
            onClick={() => setIsRunning(false)}
            disabled={!isRunning}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium hover:bg-amber-500/20 transition-colors disabled:opacity-50"
          >
            <Pause className="w-3 h-3" /> Pause
          </button>
          <button
            onClick={resetDemo}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-500/10 border border-slate-500/30 text-slate-400 text-xs font-medium hover:bg-slate-500/20 transition-colors"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
      </div>

      {/* Graph Visualization */}
      <div className="glass-card p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {project.graphNodes.map((node, i) => {
            const colors = nodeColors[node.type] || nodeColors.process;
            const isActive = i === activeNodeIndex;
            const isPast = i < activeNodeIndex;
            const isSelected = selectedNode === node.id;

            return (
              <button
                key={node.id}
                onClick={() => setSelectedNode(isSelected ? null : node.id)}
                className={`relative px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl border-2 transition-all ${colors.bg} ${
                  isActive
                    ? 'border-cyan-400 shadow-lg shadow-cyan-500/20 scale-105'
                    : isPast
                    ? 'border-green-500/50 opacity-80'
                    : colors.border
                } ${isSelected ? 'ring-2 ring-cyan-400/50' : ''}`}
              >
                {isActive && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 node-pulse" />
                )}
                {isPast && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400" />
                )}
                <div className={`text-[10px] sm:text-xs font-medium ${isActive ? 'text-cyan-300' : colors.text}`}>
                  {node.label}
                </div>
                <div className="text-[9px] sm:text-[10px] text-slate-500 mt-0.5 capitalize">{node.type}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Node Detail Panel */}
      {selectedNode && (
        <div className="glass-card p-4 sm:p-5 border-l-4 border-l-cyan-500">
          <div className="flex items-center gap-2 mb-2">
            <Circle className="w-3 h-3 text-cyan-400" />
            <h4 className="text-xs sm:text-sm font-medium text-white">
              {project.graphNodes.find(n => n.id === selectedNode)?.label}
            </h4>
            <span className="text-[10px] sm:text-xs text-slate-500 capitalize">
              ({project.graphNodes.find(n => n.id === selectedNode)?.type} node)
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            {project.graphNodes.find(n => n.id === selectedNode)?.description}
          </p>
        </div>
      )}

      {/* State Management */}
      <div className="glass-card p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-3">Agent State (LangGraph)</h4>
        <p className="text-[10px] sm:text-xs text-slate-500 mb-2 sm:mb-3">
          LangGraph maintains state throughout the workflow so agents can reason across multiple steps.
        </p>
        <pre className="p-3 sm:p-4 rounded-lg bg-[#0a0e1a] border border-[#2a3555] text-[10px] sm:text-xs text-slate-300 overflow-x-auto">
          {JSON.stringify(project.stateExample, null, 2)}
        </pre>
      </div>

      {/* Loops & Conditional Routing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="glass-card p-4 sm:p-5">
          <h4 className="text-xs sm:text-sm font-semibold text-white mb-3">Loops & Conditional Routing</h4>
          <div className="flex flex-col items-center gap-2 text-[10px] sm:text-xs">
            <div className="px-3 py-1.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">Execute Tool</div>
            <div className="w-0.5 h-3 sm:h-4 bg-slate-600" />
            <div className="px-3 py-1.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">Result Valid?</div>
            <div className="flex items-center gap-4 sm:gap-6 mt-2">
              <div className="text-center">
                <div className="text-green-400 text-[9px] sm:text-[10px] mb-1">YES</div>
                <div className="px-2 sm:px-3 py-1.5 rounded bg-green-500/10 border border-green-500/30 text-green-400">Continue</div>
              </div>
              <div className="text-center">
                <div className="text-red-400 text-[9px] sm:text-[10px] mb-1">NO</div>
                <div className="px-2 sm:px-3 py-1.5 rounded bg-red-500/10 border border-red-500/30 text-red-400">Retry</div>
              </div>
            </div>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-500 mt-3 sm:mt-4">
            Graph Engineering allows the agent to dynamically route, retry, loop, and recover.
          </p>
        </div>

        <div className="glass-card p-4 sm:p-5">
          <h4 className="text-xs sm:text-sm font-semibold text-white mb-3">Human-in-the-Loop</h4>
          <div className="flex flex-col items-center gap-2 text-[10px] sm:text-xs">
            <div className="px-3 py-1.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">AI Agent Action</div>
            <div className="w-0.5 h-3 bg-slate-600" />
            <div className="px-3 py-1.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">High Impact?</div>
            <div className="w-0.5 h-3 bg-slate-600" />
            <div className="px-3 py-1.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-400">Human Approval</div>
            <div className="w-0.5 h-3 bg-slate-600" />
            <div className="px-3 py-1.5 rounded bg-green-500/10 border border-green-500/30 text-green-400">Execute</div>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-500 mt-3 sm:mt-4">
            Critical actions require human approval before execution.
          </p>
        </div>
      </div>
    </div>
  );
}
