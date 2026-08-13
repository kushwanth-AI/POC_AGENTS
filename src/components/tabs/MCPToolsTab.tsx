'use client';

import { useState } from 'react';
import { ProjectData } from '@/data/projects';
import { Wrench, Wifi, WifiOff, ArrowUpRight, Database, Lock } from 'lucide-react';

interface Props {
  project: ProjectData;
}

export function MCPToolsTab({ project }: Props) {
  const [selectedTool, setSelectedTool] = useState<number | null>(null);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* MCP Explanation */}
      <div className="glass-card p-4 sm:p-6 border-l-4 border-l-purple-500">
        <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5 sm:mb-2">Model Context Protocol (MCP)</h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          MCP provides a <span className="text-purple-400 font-medium">standardized way</span> for AI agents to interact 
          with enterprise tools and data sources. Instead of custom integrations, MCP creates a unified protocol 
          for safe and consistent tool operations.
        </p>
      </div>

      {/* Architecture Diagram */}
      <div className="glass-card p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">MCP Architecture</h4>
        <div className="flex flex-col items-center gap-2 sm:gap-3 text-[10px] sm:text-xs">
          <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 font-medium">
            AI Agent (LangGraph)
          </div>
          <div className="w-0.5 h-4 sm:h-6 bg-gradient-to-b from-blue-500/50 to-purple-500/50" />
          <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 font-medium">
            MCP Protocol Layer
          </div>
          <div className="flex items-center gap-2 sm:gap-4 mt-1 sm:mt-2">
            {project.mcpTools.slice(0, 3).map((_, i) => (
              <div key={i} className="w-8 sm:w-12 h-0.5 bg-purple-500/30" />
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {project.mcpTools.map((tool, i) => (
              <div key={i} className="px-2 sm:px-3 py-1 sm:py-1.5 rounded bg-[#0a0e1a] border border-[#2a3555] text-[10px] sm:text-xs text-slate-400">
                {tool.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tool Cards */}
      <div>
        <h4 className="text-xs sm:text-sm font-semibold text-white mb-3 sm:mb-4">Available MCP Tools</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {project.mcpTools.map((tool, i) => (
            <button
              key={i}
              onClick={() => setSelectedTool(selectedTool === i ? null : i)}
              className={`glass-card p-3 sm:p-4 text-left transition-all hover:border-cyan-500/30 ${
                selectedTool === i ? 'border-cyan-500/50 ring-1 ring-cyan-500/30' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <div className="flex items-center gap-2">
                  <Wrench className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
                  <span className="text-xs sm:text-sm font-medium text-white">{tool.name}</span>
                </div>
                {tool.connected ? (
                  <Wifi className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-green-400" />
                ) : (
                  <WifiOff className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500" />
                )}
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 mb-2 sm:mb-3">{tool.purpose}</p>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className={`px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-medium ${
                  tool.capability === 'Read' 
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                    : tool.capability === 'Write'
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    : 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                }`}>
                  {tool.capability}
                </span>
                <span className={`px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-medium ${
                  tool.connected
                    ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                    : 'bg-slate-500/10 text-slate-500 border border-slate-500/30'
                }`}>
                  {tool.connected ? 'Connected' : 'Pending'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tool Detail */}
      {selectedTool !== null && (
        <div className="glass-card p-4 sm:p-5 border-l-4 border-l-cyan-500">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
            <h4 className="text-xs sm:text-sm font-medium text-white">{project.mcpTools[selectedTool].name} — Detail</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
            <div>
              <div className="text-[10px] sm:text-xs text-slate-500 mb-1">Purpose</div>
              <div className="text-xs sm:text-sm text-slate-300">{project.mcpTools[selectedTool].purpose}</div>
            </div>
            <div>
              <div className="text-[10px] sm:text-xs text-slate-500 mb-1">Example Operation</div>
              <code className="text-[10px] sm:text-xs text-cyan-400 bg-[#0a0e1a] px-2 py-1 rounded block overflow-x-auto">
                {project.mcpTools[selectedTool].exampleOperation}
              </code>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 mt-3 pt-3 border-t border-[#2a3555]">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-slate-500">
              <Database className="w-3 h-3" /> Data Access
            </div>
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-slate-500">
              <Lock className="w-3 h-3" /> Permission Required
            </div>
          </div>
        </div>
      )}

      {/* Data Sources */}
      <div className="glass-card p-4 sm:p-6">
        <h4 className="text-xs sm:text-sm font-semibold text-white mb-2 sm:mb-3">Connected Data Sources</h4>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {project.dataSources.map((source, i) => (
            <span key={i} className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs text-slate-300 bg-[#111827] border border-[#2a3555]">
              {source}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
