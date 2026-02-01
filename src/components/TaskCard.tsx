'use client';

import { Task, PRIORITY_COLORS, PRIORITY_LABELS } from '@/types';
import { useData } from '@/context/DataContext';
import { format, isPast, isToday, isTomorrow } from 'date-fns';
import { Calendar, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  isDragging?: boolean;
}

export function TaskCard({ task, onEdit, isDragging }: TaskCardProps) {
  const { getProject, deleteTask } = useData();
  const [showMenu, setShowMenu] = useState(false);
  const project = getProject(task.projectId);

  const formatDueDate = (dateStr?: string) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM d');
  };

  const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && task.status !== 'done';
  const dueDateText = formatDueDate(task.dueDate);

  return (
    <div
      className={clsx(
        'bg-white dark:bg-slate-800 rounded-lg p-3 shadow-sm border border-slate-200 dark:border-slate-700',
        'hover:shadow-md transition-shadow cursor-pointer relative group',
        isDragging && 'shadow-lg rotate-2 scale-105'
      )}
    >
      {/* Priority indicator */}
      <div className={clsx('absolute top-0 left-0 w-1 h-full rounded-l-lg', PRIORITY_COLORS[task.priority])} />

      {/* Menu button */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
        >
          <MoreVertical className="w-4 h-4 text-slate-400" />
        </button>
        
        {showMenu && (
          <div className="absolute right-0 mt-1 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-50 min-w-[120px]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(task);
                setShowMenu(false);
              }}
              className="w-full px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2"
            >
              <Pencil className="w-3 h-3" /> Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm('Delete this task?')) {
                  deleteTask(task.id);
                }
                setShowMenu(false);
              }}
              className="w-full px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2 text-red-500"
            >
              <Trash2 className="w-3 h-3" /> Delete
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="pl-2">
        <h4 className="font-medium text-slate-900 dark:text-slate-100 text-sm pr-6 leading-snug">
          {task.title}
        </h4>
        
        {task.description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {/* Project badge */}
          {project && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: project.color }}
            >
              {project.icon} {project.name.split(' ')[0]}
            </span>
          )}
          
          {/* Priority badge */}
          <span className={clsx(
            'px-2 py-0.5 rounded text-xs font-medium text-white',
            PRIORITY_COLORS[task.priority]
          )}>
            {PRIORITY_LABELS[task.priority]}
          </span>

          {/* Due date */}
          {dueDateText && (
            <span className={clsx(
              'inline-flex items-center gap-1 text-xs',
              isOverdue ? 'text-red-500 font-medium' : 'text-slate-500 dark:text-slate-400'
            )}>
              <Calendar className="w-3 h-3" />
              {dueDateText}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
