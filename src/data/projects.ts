export type ProjectKey = 'calendarAgent' | 'projectStatusAgent' | 'dailyIntelligenceAgent';

export interface MCPTool {
  name: string;
  purpose: string;
  capability: 'Read' | 'Write' | 'Read/Write';
  connected: boolean;
  exampleOperation: string;
}

export interface UseCaseItem {
  name: string;
  description: string;
  userRequest: string;
  agentSteps: string[];
  result: string;
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'start' | 'process' | 'decision' | 'tool' | 'end' | 'parallel';
  description: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  label?: string;
  condition?: string;
}

export interface ExecutionStep {
  label: string;
  detail: string;
  duration: string;
}

export interface ChatMessage {
  role: 'user' | 'agent';
  content: string;
}

export interface SecurityItem {
  name: string;
  description: string;
  status: 'Planned' | 'POC' | 'Production Ready';
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  items: string[];
  status: 'Completed' | 'In Progress' | 'Planned';
}

export interface ProjectData {
  key: ProjectKey;
  name: string;
  shortName: string;
  description: string;
  businessValue: string;
  status: string;
  pocStage: string;
  primaryUsers: string;
  icon: string;
  agentType: string;
  langGraphNodes: number;
  mcpToolCount: number;
  automationLevel: string;
  capabilities: string[];
  businessProblem: {
    current: string[];
    proposed: string[];
  };
  useCases: UseCaseItem[];
  graphNodes: GraphNode[];
  graphEdges: GraphEdge[];
  mcpTools: MCPTool[];
  dataSources: string[];
  executionSteps: ExecutionStep[];
  chatDemo: ChatMessage[];
  executionDemo: string[];
  techStack: Record<string, string[]>;
  security: SecurityItem[];
  observability: Record<string, string>;
  roadmap: RoadmapPhase[];
  stateExample: Record<string, unknown>;
}

export const projects: Record<ProjectKey, ProjectData> = {
  calendarAgent: {
    key: 'calendarAgent',
    name: 'AI Calendar Agent',
    shortName: 'Calendar',
    description: 'An intelligent calendar agent capable of understanding schedules, finding availability, managing meetings, and proactively assisting users with time management.',
    businessValue: 'Reduce meeting scheduling overhead by 80%. Eliminate double-bookings and scheduling conflicts. Enable natural language calendar management.',
    status: 'POC - Active Development',
    pocStage: 'Phase 1 — Core Workflow',
    primaryUsers: 'All employees, Team leads, Executive assistants',
    icon: 'Calendar',
    agentType: 'Task Execution Agent',
    langGraphNodes: 8,
    mcpToolCount: 3,
    automationLevel: 'Semi-Autonomous',
    capabilities: [
      'Check today\'s meetings',
      'Find free/busy slots',
      'Find suitable meeting times',
      'Identify scheduling conflicts',
      'Create meetings',
      'Reschedule meetings',
      'Cancel meetings',
      'Daily schedule summaries',
      'Send meeting reminders',
    ],
    businessProblem: {
      current: [
        'Employees manually check calendars across multiple tools',
        'Finding available slots requires checking each participant individually',
        'Double-bookings happen frequently due to lack of real-time conflict detection',
        'Rescheduling meetings requires multiple back-and-forth communications',
        'No proactive reminders for schedule changes or upcoming important meetings',
      ],
      proposed: [
        'Natural language interface for all calendar operations',
        'AI-powered conflict detection and resolution',
        'Automatic availability checking across participants',
        'Smart rescheduling suggestions based on preferences',
        'Proactive daily briefings and reminders',
      ],
    },
    useCases: [
      {
        name: 'Find Free Slot',
        description: 'Find available time for a new meeting',
        userRequest: 'Find a 30-minute slot tomorrow for an AI team discussion.',
        agentSteps: ['Understand request & extract parameters', 'Query calendar for tomorrow', 'Check team members availability', 'Identify conflicts', 'Find candidate slots', 'Rank by preference', 'Return best options'],
        result: 'Found 3 available slots: 10:00 AM, 2:00 PM, 4:30 PM. Recommended: 2:00 PM (all participants free, no adjacent meetings).',
      },
      {
        name: 'Today\'s Schedule',
        description: 'Get a summary of today\'s meetings',
        userRequest: 'What meetings do I have today?',
        agentSteps: ['Parse request intent', 'Query calendar API', 'Retrieve today\'s events', 'Check for conflicts', 'Generate summary'],
        result: 'You have 4 meetings today: 9:00 AM Standup, 10:30 AM Design Review, 1:00 PM Sprint Planning, 3:30 PM AI Team Sync.',
      },
      {
        name: 'Reschedule Meeting',
        description: 'Move a meeting to a new time',
        userRequest: 'Reschedule my 2 PM meeting to Thursday at the same time.',
        agentSteps: ['Identify target meeting', 'Check Thursday availability', 'Verify participant conflicts', 'Propose new slot', 'Get confirmation', 'Update calendar', 'Notify participants'],
        result: 'Meeting "Sprint Review" moved to Thursday 2:00 PM. All participants confirmed available. Notifications sent.',
      },
    ],
    graphNodes: [
      { id: 'user', label: 'User Request', type: 'start', description: 'Natural language calendar request from user' },
      { id: 'supervisor', label: 'Supervisor', type: 'process', description: 'LangGraph orchestrator that routes the request' },
      { id: 'intent', label: 'Intent Analyzer', type: 'process', description: 'Determines the calendar action needed' },
      { id: 'agent', label: 'Calendar Agent', type: 'process', description: 'Specialized agent for calendar operations' },
      { id: 'mcp', label: 'MCP Calendar Tool', type: 'tool', description: 'Model Context Protocol connector to calendar APIs' },
      { id: 'check', label: 'Check Result', type: 'decision', description: 'Validate the tool response' },
      { id: 'action', label: 'Execute Action', type: 'process', description: 'Perform the calendar modification' },
      { id: 'validate', label: 'Validation', type: 'process', description: 'Confirm action was successful' },
      { id: 'response', label: 'Response', type: 'end', description: 'Return formatted result to user' },
      { id: 'retry', label: 'Retry / Loop', type: 'process', description: 'Retry with different parameters if needed' },
    ],
    graphEdges: [
      { from: 'user', to: 'supervisor' },
      { from: 'supervisor', to: 'intent' },
      { from: 'intent', to: 'agent' },
      { from: 'agent', to: 'mcp' },
      { from: 'mcp', to: 'check' },
      { from: 'check', to: 'action', label: 'Valid', condition: 'yes' },
      { from: 'check', to: 'retry', label: 'Invalid', condition: 'no' },
      { from: 'retry', to: 'agent' },
      { from: 'action', to: 'validate' },
      { from: 'validate', to: 'response' },
    ],
    mcpTools: [
      { name: 'Calendar MCP', purpose: 'Read and manage calendar events, check availability, find free slots', capability: 'Read/Write', connected: true, exampleOperation: 'GET /calendar/events?date=2026-08-13' },
      { name: 'Meeting MCP', purpose: 'Create, update, and cancel meetings with participant management', capability: 'Read/Write', connected: true, exampleOperation: 'POST /meetings/create { title, participants, time }' },
      { name: 'Notification MCP', purpose: 'Send meeting reminders and schedule change notifications', capability: 'Write', connected: true, exampleOperation: 'POST /notifications/send { recipients, message }' },
    ],
    dataSources: ['Microsoft 365 Calendar', 'Google Calendar', 'Exchange Server', 'Teams Calendar'],
    executionSteps: [
      { label: 'Request Received', detail: 'User message parsed', duration: '50ms' },
      { label: 'Intent Detection', detail: 'Calendar query identified', duration: '120ms' },
      { label: 'Agent Selection', detail: 'Calendar Agent activated', duration: '30ms' },
      { label: 'Tool Execution', detail: 'Calendar MCP queried', duration: '800ms' },
      { label: 'Result Validation', detail: 'Response validated', duration: '100ms' },
      { label: 'Response Generated', detail: 'Natural language response', duration: '200ms' },
    ],
    chatDemo: [
      { role: 'user', content: 'What meetings do I have today?' },
      { role: 'agent', content: 'You have 4 meetings today:\n\n• 9:00 AM — Daily Standup (15 min)\n• 10:30 AM — Design Review with Sarah (45 min)\n• 1:00 PM — Sprint Planning (1 hour)\n• 3:30 PM — AI Team Sync (30 min)\n\nNo conflicts detected. Your next free slot is 11:15 AM – 1:00 PM.' },
    ],
    executionDemo: [
      'Intent detected: schedule_query',
      'Calendar Agent selected',
      'Calendar MCP called — GET /events/today',
      'Schedule retrieved: 4 events',
      'Conflicts checked: none found',
      'Response generated',
    ],
    techStack: {
      'AI / Orchestration': ['LangGraph', 'LangChain', 'GPT-4 / LLM', 'MCP Protocol'],
      'Backend': ['Python', 'FastAPI', 'Pydantic'],
      'Enterprise Integration': ['Microsoft Graph API', 'Calendar APIs', 'OAuth 2.0'],
      'Infrastructure': ['Docker', 'Redis (state)', 'PostgreSQL'],
    },
    security: [
      { name: 'OAuth 2.0 Authentication', description: 'Secure user authentication via enterprise identity provider', status: 'POC' },
      { name: 'Calendar Permission Scoping', description: 'Agent can only access calendars user has permission to view', status: 'Planned' },
      { name: 'Action Confirmation', description: 'Destructive actions (delete, cancel) require user confirmation', status: 'POC' },
      { name: 'Audit Logging', description: 'All calendar modifications are logged with timestamps', status: 'Planned' },
      { name: 'Rate Limiting', description: 'Prevent excessive API calls to calendar services', status: 'Planned' },
      { name: 'PII Protection', description: 'Meeting details are not stored in agent memory long-term', status: 'Planned' },
    ],
    observability: {
      'Agent Executions': '1,284',
      'Success Rate': '97.8%',
      'Avg Latency': '1.3s',
      'Tool Calls': '3,821',
      'Retries': '42',
      'Human Approvals': '18',
    },
    roadmap: [
      { phase: 'Phase 1', title: 'POC', items: ['Define calendar use cases', 'Build LangGraph workflow', 'Create Calendar MCP tool', 'Mock calendar integration', 'Demonstrate agent execution'], status: 'In Progress' },
      { phase: 'Phase 2', title: 'Integration', items: ['Connect Microsoft Graph API', 'OAuth authentication', 'Real calendar data access', 'State persistence', 'Observability'], status: 'Planned' },
      { phase: 'Phase 3', title: 'Pilot', items: ['Limited user rollout', 'Human-in-the-loop controls', 'Monitoring & feedback', 'Performance tuning'], status: 'Planned' },
      { phase: 'Phase 4', title: 'Production', items: ['Full organization rollout', 'High availability', 'Security hardening', 'Governance & compliance'], status: 'Planned' },
    ],
    stateExample: {
      user_request: 'Find a 30-min slot tomorrow',
      intent: 'find_free_slot',
      current_agent: 'calendar_agent',
      tool_results: ['available_slots: [10:00, 14:00, 16:30]'],
      validation_status: 'passed',
      next_action: 'return_results',
      completed: false,
    },
  },
  projectStatusAgent: {
    key: 'projectStatusAgent',
    name: 'AI Project Status Agent',
    shortName: 'Project Status',
    description: 'An AI agent that understands the current status of organizational projects by collecting information from multiple sources, identifying risks, and generating management-level reports.',
    businessValue: 'Eliminate hours of manual status collection. Provide real-time project visibility. Detect risks and blockers early. Enable data-driven project decisions.',
    status: 'POC - Architecture Design',
    pocStage: 'Phase 1 — Multi-Source Collection',
    primaryUsers: 'Project managers, Team leads, Senior management, Delivery managers',
    icon: 'BarChart3',
    agentType: 'Intelligence & Reporting Agent',
    langGraphNodes: 12,
    mcpToolCount: 5,
    automationLevel: 'Autonomous Collection',
    capabilities: [
      'Collect project information from multiple sources',
      'Consolidate cross-system data',
      'Identify completed work',
      'Identify pending work',
      'Detect blockers and dependencies',
      'Assess project risks',
      'Identify task owners',
      'Summarize project progress',
      'Generate management-level reports',
      'Track deployment status',
    ],
    businessProblem: {
      current: [
        'Project status is scattered across Jira, GitHub, Teams, and emails',
        'Manual collection takes 2-3 hours per project per week',
        'Status reports are often outdated by the time they are compiled',
        'Risk identification depends on individual experience and memory',
        'No single view of all project health across the organization',
      ],
      proposed: [
        'Automated collection from all project data sources',
        'Real-time status consolidation and normalization',
        'AI-powered risk detection and early warning',
        'Automated management-level report generation',
        'Single query interface for any project status question',
      ],
    },
    useCases: [
      {
        name: 'Project Status Report',
        description: 'Generate a comprehensive status for all AI projects',
        userRequest: 'Give me the current status of all AI projects.',
        agentSteps: ['Identify all AI projects', 'Query Jira for task status', 'Check GitHub for recent activity', 'Review Teams for blockers', 'Normalize data across sources', 'Detect risks', 'Generate report'],
        result: 'ARIA: 78% complete, UAT pending, blocker on doctor booking. IP Module: 91% complete, production validation pending. Elderly Care: 65% complete, mobile integration blocker.',
      },
      {
        name: 'Blocker Analysis',
        description: 'Identify and analyze project blockers',
        userRequest: 'What are the blockers for the Elderly Care project?',
        agentSteps: ['Query Jira for blocked items', 'Check dependency graph', 'Review recent communications', 'Identify root causes', 'Assess impact', 'Generate recommendations'],
        result: 'Two active blockers: 1) Mobile API integration awaiting third-party response (5 days). 2) UX design approval pending stakeholder review. Estimated impact: 1-week delay.',
      },
      {
        name: 'Risk Assessment',
        description: 'Identify at-risk projects',
        userRequest: 'Which projects are at risk?',
        agentSteps: ['Analyze all project timelines', 'Compare planned vs actual progress', 'Check resource allocation', 'Review dependency chains', 'Calculate risk scores', 'Prioritize alerts'],
        result: 'Two projects at risk: Elderly Care (deadline in 3 weeks, 35% remaining), ARIA (UAT blocker unresolved for 8 days). Recommended actions provided.',
      },
    ],
    graphNodes: [
      { id: 'user', label: 'User Request', type: 'start', description: 'Project status query from user or scheduled trigger' },
      { id: 'supervisor', label: 'Supervisor', type: 'process', description: 'LangGraph orchestrator that coordinates data collection' },
      { id: 'agent', label: 'Project Status Agent', type: 'process', description: 'Specialized agent for project intelligence' },
      { id: 'jira', label: 'Jira MCP', type: 'tool', description: 'Query Jira for tasks, sprints, and progress' },
      { id: 'github', label: 'GitHub MCP', type: 'tool', description: 'Check repository activity and deployments' },
      { id: 'teams', label: 'Teams MCP', type: 'tool', description: 'Scan communications for updates and blockers' },
      { id: 'normalize', label: 'Data Normalizer', type: 'process', description: 'Consolidate data from multiple sources' },
      { id: 'analyze', label: 'Status Analyzer', type: 'process', description: 'Analyze project health and progress' },
      { id: 'risk', label: 'Risk Detector', type: 'decision', description: 'Identify risks, blockers, and dependencies' },
      { id: 'report', label: 'Report Generator', type: 'process', description: 'Generate human-readable status report' },
      { id: 'result', label: 'Result', type: 'end', description: 'Deliver formatted report to user' },
    ],
    graphEdges: [
      { from: 'user', to: 'supervisor' },
      { from: 'supervisor', to: 'agent' },
      { from: 'agent', to: 'jira' },
      { from: 'agent', to: 'github' },
      { from: 'agent', to: 'teams' },
      { from: 'jira', to: 'normalize' },
      { from: 'github', to: 'normalize' },
      { from: 'teams', to: 'normalize' },
      { from: 'normalize', to: 'analyze' },
      { from: 'analyze', to: 'risk' },
      { from: 'risk', to: 'report' },
      { from: 'report', to: 'result' },
    ],
    mcpTools: [
      { name: 'Jira MCP', purpose: 'Query project boards, sprint status, task completion, and blockers', capability: 'Read', connected: true, exampleOperation: 'GET /jira/projects/AI/status' },
      { name: 'GitHub MCP', purpose: 'Check repository activity, PR status, deployments, and code changes', capability: 'Read', connected: true, exampleOperation: 'GET /github/repos/org/activity?since=7d' },
      { name: 'Teams MCP', purpose: 'Scan team channels for project updates, decisions, and blockers', capability: 'Read', connected: true, exampleOperation: 'GET /teams/channels/project-updates/messages' },
      { name: 'Documentation MCP', purpose: 'Access project documentation, architecture decisions, and specs', capability: 'Read', connected: false, exampleOperation: 'GET /docs/projects/aria/status' },
      { name: 'Deployment MCP', purpose: 'Check deployment pipelines, environments, and release status', capability: 'Read', connected: true, exampleOperation: 'GET /deployments/projects/all/status' },
    ],
    dataSources: ['Jira', 'GitHub', 'Microsoft Teams', 'Confluence', 'CI/CD Pipelines', 'Project databases'],
    executionSteps: [
      { label: 'Request Received', detail: 'Status query parsed', duration: '50ms' },
      { label: 'Agent Selected', detail: 'Project Status Agent', duration: '30ms' },
      { label: 'Parallel Collection', detail: 'Jira + GitHub + Teams queried', duration: '2.1s' },
      { label: 'Data Normalization', detail: 'Cross-source consolidation', duration: '300ms' },
      { label: 'Analysis', detail: 'Progress & risk calculation', duration: '500ms' },
      { label: 'Report Generated', detail: 'Management summary created', duration: '400ms' },
    ],
    chatDemo: [
      { role: 'user', content: 'Give me the current status of all AI projects.' },
      { role: 'agent', content: '**PROJECT STATUS — TODAY**\n\n**ARIA**\nStatus: In Progress | Progress: 78%\nCompleted: Backend integration\nPending: UAT\nBlocker: Doctor booking workflow\n\n**IP Module**\nStatus: UAT | Progress: 91%\nPending: Production validation\n\n**Elderly Care**\nStatus: Development | Progress: 65%\nBlocker: Mobile integration\n\n---\n⚠️ 2 projects have active blockers. ARIA blocker is 8 days old.' },
    ],
    executionDemo: [
      'Intent detected: project_status_all',
      'Project Status Agent selected',
      'Jira MCP called — collecting sprint data',
      'GitHub MCP called — checking activity',
      'Teams MCP called — scanning updates',
      'Data normalized across 3 sources',
      'Risks detected: 2 blockers found',
      'Status report generated',
    ],
    techStack: {
      'AI / Orchestration': ['LangGraph', 'LangChain', 'GPT-4 / LLM', 'MCP Protocol'],
      'Backend': ['Python', 'FastAPI', 'Pydantic', 'Celery'],
      'Enterprise Integration': ['Jira REST API', 'GitHub API', 'Microsoft Graph', 'Confluence API'],
      'Infrastructure': ['Docker', 'Redis', 'PostgreSQL', 'Message Queue'],
    },
    security: [
      { name: 'Project-Level Access Control', description: 'Agent respects existing project visibility permissions', status: 'Planned' },
      { name: 'Data Source Authentication', description: 'Secure OAuth connections to all enterprise systems', status: 'POC' },
      { name: 'Read-Only by Default', description: 'Agent only reads data, never modifies project systems', status: 'POC' },
      { name: 'Audit Trail', description: 'All data access logged with user attribution', status: 'Planned' },
      { name: 'Data Retention Policy', description: 'Collected data expires after configurable window', status: 'Planned' },
      { name: 'Role-Based Reporting', description: 'Report detail level varies by user role', status: 'Planned' },
    ],
    observability: {
      'Agent Executions': '856',
      'Success Rate': '94.2%',
      'Avg Latency': '3.4s',
      'Tool Calls': '4,112',
      'Retries': '67',
      'Human Approvals': '5',
    },
    roadmap: [
      { phase: 'Phase 1', title: 'POC', items: ['Define project status use cases', 'Build multi-source collection graph', 'Create Jira & GitHub MCP tools', 'Mock enterprise data', 'Demonstrate status reports'], status: 'In Progress' },
      { phase: 'Phase 2', title: 'Integration', items: ['Connect real Jira instance', 'GitHub organization access', 'Teams channel monitoring', 'Data normalization engine', 'Observability'], status: 'Planned' },
      { phase: 'Phase 3', title: 'Pilot', items: ['Selected project teams', 'Accuracy validation', 'Feedback loops', 'Report customization'], status: 'Planned' },
      { phase: 'Phase 4', title: 'Production', items: ['Full organization coverage', 'Scheduled reporting', 'Executive dashboards', 'Governance & compliance'], status: 'Planned' },
    ],
    stateExample: {
      user_request: 'Status of all AI projects',
      intent: 'project_status_all',
      current_agent: 'project_status_agent',
      tool_results: ['jira: 3 projects', 'github: 12 PRs', 'teams: 5 updates'],
      validation_status: 'data_collected',
      next_action: 'generate_report',
      completed: false,
    },
  },
  dailyIntelligenceAgent: {
    key: 'dailyIntelligenceAgent',
    name: 'AI Daily Intelligence Agent',
    shortName: 'Daily Intel',
    description: 'An autonomous AI agent that collects important information from multiple organizational sources and generates a daily intelligence briefing — replacing manual morning checks across multiple systems.',
    businessValue: 'Save 30+ minutes per employee per day. Ensure critical information is never missed. Proactive issue detection. Unified organizational awareness.',
    status: 'POC - Concept Design',
    pocStage: 'Phase 1 — Information Architecture',
    primaryUsers: 'All employees, Team leads, Management, Operations teams',
    icon: 'Newspaper',
    agentType: 'Autonomous Intelligence Agent',
    langGraphNodes: 14,
    mcpToolCount: 5,
    automationLevel: 'Fully Autonomous',
    capabilities: [
      'Collect updates from all enterprise sources',
      'Filter information by relevance and priority',
      'Detect critical issues and alerts',
      'Summarize project progress',
      'Compile meeting schedules',
      'Identify action items',
      'Generate daily briefing document',
      'Publish to multiple channels',
      'Personalize briefings per role',
      'Track information trends over time',
    ],
    businessProblem: {
      current: [
        'Employees check 5+ systems every morning (email, Teams, Jira, calendar, dashboards)',
        'Critical information is buried in noise',
        'Important updates are often missed or discovered too late',
        'No unified view of what happened since yesterday',
        'Manual information gathering is inconsistent and time-consuming',
      ],
      proposed: [
        'Automated overnight information collection from all sources',
        'AI-powered priority filtering and relevance scoring',
        'Critical issue detection and immediate alerting',
        'Personalized daily briefing delivered proactively',
        'Single source of organizational intelligence',
      ],
    },
    useCases: [
      {
        name: 'Daily Briefing Generation',
        description: 'Automatically generate and publish morning intelligence',
        userRequest: '(Scheduled) Generate daily briefing for AI team.',
        agentSteps: ['Trigger at 7:00 AM', 'Collect project updates', 'Check calendar events', 'Scan for critical alerts', 'Gather deployment info', 'Filter by relevance', 'Prioritize information', 'Generate briefing', 'Review gate', 'Publish to Teams'],
        result: 'Daily AI Intelligence published: 3 important updates, 4 meetings today, 1 critical alert (production issue), 2 project milestones reached.',
      },
      {
        name: 'Critical Alert Detection',
        description: 'Detect and escalate urgent issues immediately',
        userRequest: '(Autonomous) Monitor for critical events.',
        agentSteps: ['Continuous monitoring', 'Production alert detected', 'Severity assessment', 'Impact analysis', 'Stakeholder identification', 'Immediate notification'],
        result: 'Critical alert: Production deployment failed for ARIA at 11:42 PM. Impact: User-facing. Notified: DevOps team, Project lead. Auto-created incident ticket.',
      },
      {
        name: 'Custom Intelligence Query',
        description: 'On-demand intelligence for specific topics',
        userRequest: 'What happened in the AI program this week?',
        agentSteps: ['Parse time range (this week)', 'Collect all AI project data', 'Filter significant events', 'Identify milestones', 'Compile weekly summary'],
        result: 'This week: 2 projects advanced phases, 14 PRs merged, 1 new blocker identified, Sprint velocity +15% from last week, 3 key decisions made in architecture review.',
      },
    ],
    graphNodes: [
      { id: 'trigger', label: 'Scheduled Trigger', type: 'start', description: 'Daily schedule or manual trigger activates the agent' },
      { id: 'supervisor', label: 'Supervisor', type: 'process', description: 'LangGraph orchestrator managing collection flow' },
      { id: 'collector', label: 'Information Collector', type: 'process', description: 'Coordinates parallel data collection' },
      { id: 'projects', label: 'Project MCP', type: 'tool', description: 'Collect project updates and status changes' },
      { id: 'calendar', label: 'Calendar MCP', type: 'tool', description: 'Gather today\'s schedule and upcoming events' },
      { id: 'critical', label: 'Incident MCP', type: 'tool', description: 'Check for critical alerts and incidents' },
      { id: 'comms', label: 'Communication MCP', type: 'tool', description: 'Scan channels for important messages' },
      { id: 'filter', label: 'Information Filter', type: 'process', description: 'Remove noise, duplicates, and irrelevant items' },
      { id: 'priority', label: 'Priority Analyzer', type: 'decision', description: 'Score and rank information by importance' },
      { id: 'summary', label: 'Summary Generator', type: 'process', description: 'Generate human-readable briefing sections' },
      { id: 'review', label: 'Human Review', type: 'decision', description: 'Optional human review before publication' },
      { id: 'publish', label: 'Auto Publish', type: 'end', description: 'Deliver briefing to configured channels' },
    ],
    graphEdges: [
      { from: 'trigger', to: 'supervisor' },
      { from: 'supervisor', to: 'collector' },
      { from: 'collector', to: 'projects' },
      { from: 'collector', to: 'calendar' },
      { from: 'collector', to: 'critical' },
      { from: 'collector', to: 'comms' },
      { from: 'projects', to: 'filter' },
      { from: 'calendar', to: 'filter' },
      { from: 'critical', to: 'filter' },
      { from: 'comms', to: 'filter' },
      { from: 'filter', to: 'priority' },
      { from: 'priority', to: 'summary' },
      { from: 'summary', to: 'review' },
      { from: 'review', to: 'publish', label: 'Approved' },
    ],
    mcpTools: [
      { name: 'Project MCP', purpose: 'Collect project status changes, milestones, and blockers', capability: 'Read', connected: true, exampleOperation: 'GET /projects/updates?since=yesterday' },
      { name: 'Calendar MCP', purpose: 'Retrieve today\'s schedule and upcoming important events', capability: 'Read', connected: true, exampleOperation: 'GET /calendar/today?include=important' },
      { name: 'Communication MCP', purpose: 'Scan Teams/Slack channels for significant updates', capability: 'Read', connected: true, exampleOperation: 'GET /communications/important?since=16h' },
      { name: 'Incident MCP', purpose: 'Check production alerts, incidents, and critical issues', capability: 'Read', connected: true, exampleOperation: 'GET /incidents/active?severity=high' },
      { name: 'Notification MCP', purpose: 'Publish briefings to Teams, Slack, email, or dashboards', capability: 'Write', connected: false, exampleOperation: 'POST /publish/briefing { channel, content }' },
    ],
    dataSources: ['Jira', 'GitHub', 'Microsoft Teams', 'Calendar', 'Incident Management', 'Deployment Systems', 'Email'],
    executionSteps: [
      { label: 'Trigger Activated', detail: 'Scheduled at 7:00 AM', duration: '0ms' },
      { label: 'Collection Started', detail: '4 sources in parallel', duration: '100ms' },
      { label: 'Data Collected', detail: '47 items from 4 sources', duration: '3.2s' },
      { label: 'Filtered', detail: '47 → 12 relevant items', duration: '400ms' },
      { label: 'Prioritized', detail: '3 critical, 5 important, 4 info', duration: '300ms' },
      { label: 'Briefing Generated', detail: 'Sections compiled', duration: '600ms' },
      { label: 'Published', detail: 'Delivered to Teams channel', duration: '200ms' },
    ],
    chatDemo: [
      { role: 'user', content: '(System) Daily briefing triggered — 7:00 AM' },
      { role: 'agent', content: '**GOOD MORNING — DAILY AI INTELLIGENCE**\n\n🔴 **CRITICAL**\n• Production issue detected: ARIA API timeout (since 11:42 PM)\n\n📋 **PROJECT UPDATES**\n• IP Module — UAT testing completed successfully\n• Elderly Care — API integration PR merged\n• ARIA — Blocker escalated to architecture team\n\n📅 **MEETINGS TODAY**\n• 10:00 AM — Project Review\n• 12:30 PM — AI Team Discussion\n• 3:00 PM — Sprint Demo\n\n⚠️ **ATTENTION NEEDED**\n• Customer issue #4521 unresolved (48h)\n• Deployment window tonight 10 PM–12 AM\n\n---\n*Published to #ai-team-updates*' },
    ],
    executionDemo: [
      'Daily trigger activated — 7:00 AM',
      'Project MCP called — updates collected',
      'Calendar MCP called — schedule retrieved',
      'Incident MCP called — 1 critical alert',
      'Communication MCP called — channels scanned',
      'Information filtered: 47 → 12 items',
      'Priority analysis: 3 critical, 5 important',
      'Daily briefing generated',
      'Publication ready — Teams channel',
    ],
    techStack: {
      'AI / Orchestration': ['LangGraph', 'LangChain', 'GPT-4 / LLM', 'MCP Protocol', 'Cron Scheduling'],
      'Backend': ['Python', 'FastAPI', 'Celery', 'APScheduler'],
      'Enterprise Integration': ['Microsoft Graph', 'Jira API', 'GitHub API', 'Incident APIs', 'Webhook Publishing'],
      'Infrastructure': ['Docker', 'Redis', 'PostgreSQL', 'Message Queue', 'Event Bus'],
    },
    security: [
      { name: 'Source Authentication', description: 'Secure connections to all information sources', status: 'Planned' },
      { name: 'Role-Based Personalization', description: 'Briefing content filtered by user clearance level', status: 'Planned' },
      { name: 'Publication Approval', description: 'Optional human review before publishing critical alerts', status: 'POC' },
      { name: 'Information Classification', description: 'Automatic sensitivity labeling of collected data', status: 'Planned' },
      { name: 'Channel Security', description: 'Publication channels respect access controls', status: 'Planned' },
      { name: 'Data Minimization', description: 'Collect only what is needed for the briefing scope', status: 'Planned' },
    ],
    observability: {
      'Agent Executions': '312',
      'Success Rate': '99.1%',
      'Avg Latency': '4.8s',
      'Tool Calls': '1,560',
      'Retries': '8',
      'Human Approvals': '31',
    },
    roadmap: [
      { phase: 'Phase 1', title: 'POC', items: ['Define intelligence categories', 'Build collection workflow', 'Create source MCP tools', 'Mock organizational data', 'Demonstrate daily briefing'], status: 'In Progress' },
      { phase: 'Phase 2', title: 'Integration', items: ['Connect real enterprise sources', 'Scheduling infrastructure', 'Priority algorithm tuning', 'Publication channel setup', 'Observability'], status: 'Planned' },
      { phase: 'Phase 3', title: 'Pilot', items: ['Selected team rollout', 'Personalization engine', 'Feedback & relevance tuning', 'Multi-channel delivery'], status: 'Planned' },
      { phase: 'Phase 4', title: 'Production', items: ['Organization-wide deployment', 'Role-based intelligence', 'Advanced analytics', 'Governance & compliance', 'Custom briefing templates'], status: 'Planned' },
    ],
    stateExample: {
      trigger: 'scheduled_daily_7am',
      intent: 'generate_daily_briefing',
      current_agent: 'intelligence_agent',
      tool_results: ['projects: 3 updates', 'calendar: 3 meetings', 'incidents: 1 critical'],
      validation_status: 'content_ready',
      next_action: 'publish_briefing',
      completed: false,
    },
  },
};

export const projectKeys: ProjectKey[] = ['calendarAgent', 'projectStatusAgent', 'dailyIntelligenceAgent'];
