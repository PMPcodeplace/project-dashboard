export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'backlog' | 'in-progress' | 'review' | 'done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  projectId: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  status: 'active' | 'planned' | 'on-hold' | 'completed';
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'task_created' | 'task_moved' | 'task_completed' | 'task_updated';
  taskId: string;
  taskTitle: string;
  projectId: string;
  details?: string;
  timestamp: string;
}

export interface DashboardData {
  projects: Project[];
  tasks: Task[];
  activities: Activity[];
}

export const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
];

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'bg-slate-500',
  medium: 'bg-blue-500',
  high: 'bg-orange-500',
  urgent: 'bg-red-500',
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

export const STATUS_COLORS: Record<Project['status'], string> = {
  active: 'bg-green-500',
  planned: 'bg-blue-500',
  'on-hold': 'bg-yellow-500',
  completed: 'bg-slate-500',
};
