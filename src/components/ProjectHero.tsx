'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, BarChart3, Newspaper } from 'lucide-react';
import { ProjectData } from '@/data/projects';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calendar,
  BarChart3,
  Newspaper,
};

interface Props {
  project: ProjectData;
}

export function ProjectHero({ project }: Props) {
  const Icon = iconMap[project.icon] || Calendar;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.key}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="mb-4 sm:mb-6"
      >
        <div className="glass-card p-4 sm:p-6">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-500/30 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{project.name}</h1>
                <span className="px-2 py-0.5 text-[10px] sm:text-xs font-medium rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400">
                  {project.status}
                </span>
              </div>
              <p className="text-slate-400 mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-4 mt-2 sm:mt-3 text-[10px] sm:text-xs text-slate-500">
                <span><span className="text-slate-400">Stage:</span> {project.pocStage}</span>
                <span><span className="text-slate-400">Users:</span> {project.primaryUsers}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
