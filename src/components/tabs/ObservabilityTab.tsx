'use client';

import { ProjectData } from '@/data/projects';
import { Activity, BarChart3, Clock, CheckCircle2, RefreshCw, UserCheck, Info } from 'lucide-react';

interface Props {
  project: ProjectData;
}

const metricIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  'Agent Executions': Activity,
  'Success Rate': CheckCircle2,
  'Avg Latency': Clock,
  'Tool Calls': BarChart3,
  'Retries': RefreshCw,
  'Human Approvals': UserCheck,
};

export function ObservabilityTab({ project }: Props) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white">Observability Dashboard</h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5 sm:mt-1">Agent execution metrics and monitoring.</p>
        </div>
        <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-medium bg-amber-500/10 border border-amber-500/30 text-amber-400 self-start sm:self-auto">
          Demo / Mock Metrics
        </span>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {Object.entries(project.observability).map(([label, value]) => {
          const Icon = metricIcons[label] || Activity;
          return (
            <div key={label} className="glass-card p-3 sm:p-5 text-center">
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 mx-auto mb-1.5 sm:mb-2" />
              <div className="text-lg sm:text-2xl font-bold text-white">{value}</div>
              <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1">{label}</div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="glass-card p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">Execution Trend (Last 7 Days)</h4>
        <div className="h-32 sm:h-40 flex items-end justify-between gap-1.5 sm:gap-2 px-2 sm:px-4">
          {[65, 78, 92, 85, 71, 96, 88].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t bg-gradient-to-t from-cyan-500/60 to-blue-500/40 transition-all"
                style={{ height: `${val}%` }}
              />
              <span className="text-[8px] sm:text-[10px] text-slate-600">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="glass-card p-4 sm:p-5">
          <h4 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-3">Token Usage</h4>
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex justify-between text-[10px] sm:text-xs">
              <span className="text-slate-400">Input Tokens</span>
              <span className="text-slate-300">124,521</span>
            </div>
            <div className="flex justify-between text-[10px] sm:text-xs">
              <span className="text-slate-400">Output Tokens</span>
              <span className="text-slate-300">87,234</span>
            </div>
            <div className="flex justify-between text-[10px] sm:text-xs">
              <span className="text-slate-400">Estimated Cost</span>
              <span className="text-slate-300">$12.84</span>
            </div>
          </div>
        </div>
        <div className="glass-card p-4 sm:p-5">
          <h4 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-3">Error Breakdown</h4>
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex justify-between text-[10px] sm:text-xs">
              <span className="text-slate-400">Tool Timeouts</span>
              <span className="text-amber-400">12</span>
            </div>
            <div className="flex justify-between text-[10px] sm:text-xs">
              <span className="text-slate-400">Validation Failures</span>
              <span className="text-amber-400">8</span>
            </div>
            <div className="flex justify-between text-[10px] sm:text-xs">
              <span className="text-slate-400">Auth Errors</span>
              <span className="text-red-400">3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 p-3 sm:p-4 rounded-lg bg-amber-500/5 border border-amber-500/20">
        <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 mt-0.5 shrink-0" />
        <p className="text-[10px] sm:text-xs text-amber-300/80">
          All metrics shown are <span className="font-medium">demo/mock data</span> for demonstration purposes. 
          Real observability will be implemented in Phase 2.
        </p>
      </div>
    </div>
  );
}
