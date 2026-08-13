'use client';

import { ProjectData } from '@/data/projects';
import { CheckCircle2, Target, Users, Lightbulb, Workflow, Wrench, Bot, Zap } from 'lucide-react';

interface Props {
  project: ProjectData;
}

export function OverviewTab({ project }: Props) {
  const metricCards = [
    { label: 'Agent Type', value: project.agentType, icon: Bot },
    { label: 'LangGraph Nodes', value: project.langGraphNodes.toString(), icon: Workflow },
    { label: 'MCP Tools', value: project.mcpToolCount.toString(), icon: Wrench },
    { label: 'Automation', value: project.automationLevel, icon: Zap },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
        {metricCards.map((card) => (
          <div key={card.label} className="glass-card p-3 sm:p-4 text-center">
            <card.icon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 mx-auto mb-1.5 sm:mb-2" />
            <div className="text-sm sm:text-lg font-semibold text-white leading-tight">{card.value}</div>
            <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Business Value */}
      <div className="glass-card p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-semibold text-white">Business Value</h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{project.businessValue}</p>
      </div>

      {/* Key Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="glass-card p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <Target className="w-4 h-4 text-cyan-400" />
            <h4 className="text-xs sm:text-sm font-medium text-white">Current Stage</h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">{project.pocStage}</p>
          <div className="mt-2 sm:mt-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10px] sm:text-xs text-amber-400">{project.status}</span>
          </div>
        </div>

        <div className="glass-card p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <Users className="w-4 h-4 text-purple-400" />
            <h4 className="text-xs sm:text-sm font-medium text-white">Primary Users</h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">{project.primaryUsers}</p>
        </div>

        <div className="glass-card p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <h4 className="text-xs sm:text-sm font-medium text-white">Automation Level</h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">{project.automationLevel}</p>
          <p className="text-[10px] sm:text-xs text-slate-500 mt-1">Powered by LangGraph orchestration</p>
        </div>
      </div>

      {/* Capabilities */}
      <div className="glass-card p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">Key Capabilities</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {project.capabilities.map((cap, i) => (
            <div key={i} className="flex items-start gap-2 p-2 sm:p-3 rounded-lg bg-[#111827]/50 border border-[#2a3555]/50">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400 mt-0.5 shrink-0" />
              <span className="text-xs sm:text-sm text-slate-300">{cap}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Statement */}
      <div className="glass-card p-4 sm:p-6 border-l-4 border-l-cyan-500">
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          <span className="text-cyan-400 font-medium">Architecture: </span>
          This agent is built using <span className="text-white font-medium">LangGraph</span> for workflow orchestration, 
          <span className="text-white font-medium"> MCP (Model Context Protocol)</span> for standardized tool integration, 
          and <span className="text-white font-medium">specialized nodes</span> for intent analysis, action execution, validation, and conditional routing.
          The LLM provides reasoning — LangGraph controls the workflow.
        </p>
      </div>
    </div>
  );
}
