'use client';

import { useData } from '@/context/DataContext';
import { CheckCircle2, Clock, AlertTriangle, ListTodo } from 'lucide-react';
import { isPast, isToday, isTomorrow, addDays, isWithinInterval } from 'date-fns';

export function DashboardStats() {
  const { data } = useData();
  const tasks = data.tasks;

  const stats = {
    total: tasks.length,
    done: tasks.filter(t => t.status === 'done').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    overdue: tasks.filter(t => {
      if (!t.dueDate || t.status === 'done') return false;
      return isPast(new Date(t.dueDate)) && !isToday(new Date(t.dueDate));
    }).length,
  };

  const statCards = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: ListTodo,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: Clock,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    },
    {
      label: 'Completed',
      value: stats.done,
      icon: CheckCircle2,
      color: 'bg-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: 'Overdue',
      value: stats.overdue,
      icon: AlertTriangle,
      color: 'bg-red-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map(stat => (
        <div
          key={stat.label}
          className={`${stat.bgColor} rounded-xl p-4 border border-slate-200 dark:border-slate-700`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                {stat.value}
              </p>
            </div>
            <div className={`${stat.color} p-3 rounded-lg`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function UpcomingDeadlines() {
  const { data, getProject } = useData();
  
  const upcoming = data.tasks
    .filter(t => {
      if (!t.dueDate || t.status === 'done') return false;
      const dueDate = new Date(t.dueDate);
      const weekFromNow = addDays(new Date(), 7);
      return isWithinInterval(dueDate, { start: new Date(), end: weekFromNow }) ||
             isPast(dueDate);
    })
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
    .slice(0, 5);

  const formatDueDate = (dateStr: string) => {
    const date = new Date(dateStr);
    if (isPast(date) && !isToday(date)) return 'Overdue';
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    const days = Math.ceil((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return `${days} days`;
  };

  if (upcoming.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
          📅 Upcoming Deadlines
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No upcoming deadlines this week! 🎉
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
      <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
        📅 Upcoming Deadlines
      </h3>
      <div className="space-y-3">
        {upcoming.map(task => {
          const project = getProject(task.projectId);
          const isOverdue = isPast(new Date(task.dueDate!)) && !isToday(new Date(task.dueDate!));
          return (
            <div
              key={task.id}
              className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700 last:border-0"
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: project?.color || '#94a3b8' }}
                />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {project?.name}
                  </p>
                </div>
              </div>
              <span
                className={`text-xs font-medium px-2 py-1 rounded ${
                  isOverdue
                    ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {formatDueDate(task.dueDate!)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function RecentActivity() {
  const { data, getProject } = useData();
  const activities = data.activities.slice(0, 8);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'task_completed':
        return '✅';
      case 'task_created':
        return '➕';
      case 'task_moved':
        return '➡️';
      case 'task_updated':
        return '✏️';
      default:
        return '📝';
    }
  };

  const formatTime = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
      <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
        🕐 Recent Activity
      </h3>
      <div className="space-y-3">
        {activities.map(activity => {
          const project = getProject(activity.projectId);
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 py-2 border-b border-slate-100 dark:border-slate-700 last:border-0"
            >
              <span className="text-lg">{getActivityIcon(activity.type)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900 dark:text-slate-100 truncate">
                  {activity.taskTitle}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: project?.color || '#94a3b8' }}
                  />
                  {project?.name}
                  {activity.details && ` • ${activity.details}`}
                </p>
              </div>
              <span className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">
                {formatTime(activity.timestamp)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
