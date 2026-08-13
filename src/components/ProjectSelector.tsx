'use client';

import { ChevronDown, Calendar, BarChart3, Newspaper } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { ProjectKey, projects, projectKeys } from '@/data/projects';

const iconMap = {
  Calendar,
  BarChart3,
  Newspaper,
};

interface ProjectSelectorProps {
  selected: ProjectKey;
  onSelect: (key: ProjectKey) => void;
}

export function ProjectSelector({ selected, onSelect }: ProjectSelectorProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectedProject = projects[selected];
  const Icon = iconMap[selectedProject.icon as keyof typeof iconMap] || Calendar;

  return (
    <div className="" ref={ref}>
      <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
        Select Project
      </label>
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="w-full md:w-96 flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-[#2a3555] bg-[#1a2035] hover:bg-[#1f2847] hover:border-cyan-500/30 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center">
              <Icon className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-left">
              <div className="text-sm font-medium text-white">{selectedProject.name}</div>
              <div className="text-xs text-slate-500">{selectedProject.agentType}</div>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="absolute top-full left-0 mt-2 w-full md:w-96 rounded-xl border border-[#2a3555] bg-[#1a2035] shadow-2xl shadow-black/50 overflow-hidden z-40">
            {projectKeys.map((key) => {
              const p = projects[key];
              const PIcon = iconMap[p.icon as keyof typeof iconMap] || Calendar;
              return (
                <button
                  key={key}
                  onClick={() => { onSelect(key); setOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[#1f2847] transition-colors ${
                    key === selected ? 'bg-cyan-500/10 border-l-2 border-l-cyan-400' : ''
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center">
                    <PIcon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-white">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.agentType}</div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
