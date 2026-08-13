'use client';

import { ProjectData } from '@/data/projects';
import { Shield, Lock } from 'lucide-react';

interface Props {
  project: ProjectData;
}

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  'Planned': { bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/30' },
  'POC': { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  'Production Ready': { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30' },
};

const additionalGuardrails = [
  { name: 'Prompt Injection Protection', description: 'Input sanitization and boundary enforcement', status: 'Planned' as const },
  { name: 'MCP Tool Validation', description: 'Tool inputs validated against schemas', status: 'POC' as const },
  { name: 'Rate Limiting', description: 'Request throttling to prevent abuse', status: 'Planned' as const },
  { name: 'Secrets Management', description: 'Credentials stored in vault', status: 'Planned' as const },
  { name: 'Data Isolation', description: 'Agent context boundaries', status: 'Planned' as const },
  { name: 'PII Protection', description: 'Sensitive data masked in logs', status: 'Planned' as const },
];

export function SecurityTab({ project }: Props) {
  const allItems = [...project.security, ...additionalGuardrails];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-2 sm:gap-3">
        <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
        <h3 className="text-base sm:text-lg font-semibold text-white">Security & Guardrails</h3>
      </div>

      <p className="text-xs sm:text-sm text-slate-400">
        Enterprise-grade security controls for safe AI agent operation.
      </p>

      {/* Security Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
        {allItems.map((item, i) => {
          const colors = statusColors[item.status] || statusColors['Planned'];
          return (
            <div key={i} className="glass-card p-3 sm:p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 flex-1 min-w-0">
                  <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-medium text-white truncate">{item.name}</h4>
                    <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{item.description}</p>
                  </div>
                </div>
                <span className={`shrink-0 px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-medium ${colors.bg} ${colors.text} border ${colors.border}`}>
                  {item.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
