'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, ChevronDown, Calendar, BarChart3, Newspaper, Menu, X } from 'lucide-react';
import { ProjectKey, projects, projectKeys } from '@/data/projects';

const tabs = [
  'Overview',
  'Business Problem',
  'Use Cases',
  'LangGraph',
  'MCP & Tools',
  'Orchestration',
  'Example Interaction',
  'Tech Stack',
  'Security',
  'Observability',
  'Roadmap',
];

const iconMap = { Calendar, BarChart3, Newspaper };

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  selectedProject: ProjectKey;
  onProjectChange: (key: ProjectKey) => void;
}

export function Header({ activeTab, onTabChange, selectedProject, onProjectChange }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const currentProject = projects[selectedProject];
  const CurrentIcon = iconMap[currentProject.icon as keyof typeof iconMap] || Calendar;

  return (
    <header className="sticky top-0 z-50 border-b border-[#2a3555]/60 bg-[#0a0e1a]/95 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        {/* Brand Row */}
        <div className="flex items-center justify-between h-12 sm:h-14">
          {/* Left — Logo + Title */}
          <div className="flex items-center gap-2 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/apollo-logo.png"
              alt="Apollo Hospitals"
              className="h-7 sm:h-9 w-auto object-contain"
              onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }}
            />
            <div className="hidden w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 items-center justify-center">
              <span className="text-white text-xs sm:text-sm font-bold">A</span>
            </div>
            <div>
              <span className="text-xs sm:text-sm font-semibold text-white">Apollo Hospitals</span>
              <span className="hidden sm:inline text-[10px] text-slate-500 ml-1.5">AI Agent Platform</span>
            </div>
          </div>

          {/* Center — Project Selector Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg border border-[#2a3555] bg-[#1a2035] hover:bg-[#1f2847] hover:border-cyan-500/30 transition-all"
            >
              <CurrentIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
              <span className="text-xs sm:text-sm font-medium text-white max-w-[100px] sm:max-w-none truncate">
                {currentProject.shortName}
              </span>
              <ChevronDown className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 sm:w-72 rounded-xl border border-[#2a3555] bg-[#1a2035] shadow-2xl shadow-black/50 overflow-hidden z-50">
                <div className="px-4 py-2 border-b border-[#2a3555]">
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Select Project</span>
                </div>
                {projectKeys.map((key) => {
                  const p = projects[key];
                  const PIcon = iconMap[p.icon as keyof typeof iconMap] || Calendar;
                  return (
                    <button
                      key={key}
                      onClick={() => { onProjectChange(key); setDropdownOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#1f2847] transition-colors ${
                        key === selectedProject ? 'bg-cyan-500/10 border-l-2 border-l-cyan-400' : ''
                      }`}
                    >
                      <PIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-white">{p.name}</div>
                        <div className="text-[10px] text-slate-500">{p.agentType}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right — Badges (desktop) + Mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-amber-500/30 bg-amber-500/10">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-[10px] text-amber-400 font-medium">POC</span>
            </div>
            <div className="hidden lg:flex items-center gap-1 px-2.5 py-1 rounded-full border border-purple-500/30 bg-purple-500/10">
              <Sparkles className="w-2.5 h-2.5 text-purple-400" />
              <span className="text-[10px] text-purple-400 font-medium">AI Architecture</span>
            </div>
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Tab Navigation — Desktop (horizontal scroll) */}
        <nav className="hidden sm:flex overflow-x-auto scrollbar-thin -mb-px">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`shrink-0 px-3 py-2 text-xs font-medium border-b-2 transition-all ${
                activeTab === tab
                  ? 'text-cyan-400 border-cyan-400'
                  : 'text-slate-500 border-transparent hover:text-slate-300 hover:border-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Tab Navigation — Mobile (dropdown) */}
        {mobileMenuOpen && (
          <div className="sm:hidden py-2 border-t border-[#2a3555]/50">
            <div className="grid grid-cols-2 gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => { onTabChange(tab); setMobileMenuOpen(false); }}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-left ${
                    activeTab === tab
                      ? 'text-cyan-400 bg-cyan-500/10'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
