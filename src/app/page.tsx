'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { ProjectHero } from '@/components/ProjectHero';
import { ProjectTabs } from '@/components/ProjectTabs';
import { projects, ProjectKey } from '@/data/projects';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectKey>('calendarAgent');
  const [activeTab, setActiveTab] = useState('Overview');
  const project = projects[selectedProject];

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        selectedProject={selectedProject}
        onProjectChange={setSelectedProject}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {activeTab === 'Overview' && <ProjectHero project={project} />}
        <ProjectTabs project={project} activeTab={activeTab} onTabChange={setActiveTab} />
      </main>
    </div>
  );
}
