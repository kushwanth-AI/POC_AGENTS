'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ProjectData } from '@/data/projects';
import { OverviewTab } from '@/components/tabs/OverviewTab';
import { BusinessProblemTab } from '@/components/tabs/BusinessProblemTab';
import { UseCasesTab } from '@/components/tabs/UseCasesTab';
import { LangGraphTab } from '@/components/tabs/LangGraphTab';
import { MCPToolsTab } from '@/components/tabs/MCPToolsTab';
import { OrchestrationTab } from '@/components/tabs/OrchestrationTab';
import { ExampleInteractionTab } from '@/components/tabs/ExampleInteractionTab';
import { TechStackTab } from '@/components/tabs/TechStackTab';
import { SecurityTab } from '@/components/tabs/SecurityTab';
import { ObservabilityTab } from '@/components/tabs/ObservabilityTab';
import { RoadmapTab } from '@/components/tabs/RoadmapTab';

interface Props {
  project: ProjectData;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ProjectTabs({ project, activeTab }: Props) {
  const renderTab = () => {
    switch (activeTab) {
      case 'Overview': return <OverviewTab project={project} />;
      case 'Business Problem': return <BusinessProblemTab project={project} />;
      case 'Use Cases': return <UseCasesTab project={project} />;
      case 'LangGraph': return <LangGraphTab project={project} />;
      case 'MCP & Tools': return <MCPToolsTab project={project} />;
      case 'Orchestration': return <OrchestrationTab project={project} />;
      case 'Example Interaction': return <ExampleInteractionTab project={project} />;
      case 'Tech Stack': return <TechStackTab project={project} />;
      case 'Security': return <SecurityTab project={project} />;
      case 'Observability': return <ObservabilityTab project={project} />;
      case 'Roadmap': return <RoadmapTab project={project} />;
      default: return <OverviewTab project={project} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${project.key}-${activeTab}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        {renderTab()}
      </motion.div>
    </AnimatePresence>
  );
}
