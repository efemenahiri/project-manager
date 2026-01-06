
import React from 'react';
import { 
  Layout, 
  CheckCircle, 
  Zap, 
  Smartphone, 
  Database, 
  Filter,
  Layers,
  Code
} from 'lucide-react';
import { Feature, Priority, Status, Task } from './types';

export const FEATURES: Feature[] = [
  {
    title: "Kanban Board",
    description: "Effortless drag & drop workflow with fluid animations and real-time visual feedback.",
    icon: <Layout className="w-6 h-6 text-indigo-400" />
  },
  {
    title: "Task Management",
    description: "Granular control over task statuses, priorities, and descriptions in a beautiful interface.",
    icon: <CheckCircle className="w-6 h-6 text-emerald-400" />
  },
  {
    title: "Advanced Filters",
    description: "Sift through complex projects with powerful search and multi-dimensional filtering.",
    icon: <Filter className="w-6 h-6 text-blue-400" />
  },
  {
    title: "Responsive Core",
    description: "A first-class experience across mobile, tablet, and desktop without compromising power.",
    icon: <Smartphone className="w-6 h-6 text-pink-400" />
  },
  {
    title: "Mock Persistent API",
    description: "Lightning-fast performance powered by a robust local architecture, perfect for scale.",
    icon: <Database className="w-6 h-6 text-orange-400" />
  },
  {
    title: "Developer First",
    description: "Clean component architecture designed for extendability and rock-solid reliability.",
    icon: <Code className="w-6 h-6 text-cyan-400" />
  }
];

export const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design System Architecture',
    description: 'Establish core color palette and typography scale for the new project dashboard.',
    status: Status.TODO,
    priority: Priority.HIGH,
    assignee: { name: 'Alex Rivera', avatar: 'https://picsum.photos/seed/alex/100/100' }
  },
  {
    id: '2',
    title: 'Implement Kanban Drag-and-Drop',
    description: 'Integrate Framer Motion or Dnd Kit for smooth card transitions between columns.',
    status: Status.IN_PROGRESS,
    priority: Priority.HIGH,
    assignee: { name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/sarah/100/100' }
  },
  {
    id: '3',
    title: 'Mobile Layout Optimization',
    description: 'Ensure the task cards stack correctly on small viewport devices.',
    status: Status.TODO,
    priority: Priority.MEDIUM,
    assignee: { name: 'Marcus Bell', avatar: 'https://picsum.photos/seed/marcus/100/100' }
  },
  {
    id: '4',
    title: 'Authentication Middleware',
    description: 'Set up JWT validation and route protection for sensitive API endpoints.',
    status: Status.DONE,
    priority: Priority.LOW,
    assignee: { name: 'Alex Rivera', avatar: 'https://picsum.photos/seed/alex/100/100' }
  }
];
