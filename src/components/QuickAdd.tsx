'use client';

import { useState } from 'react';
import { useData } from '@/context/DataContext';
import { Plus, X } from 'lucide-react';
import { Priority } from '@/types';
import clsx from 'clsx';

export function QuickAdd() {
  const { data, addTask } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState(data.projects[0]?.id || '');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      projectId,
      status: 'backlog',
      priority,
    });

    setTitle('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 
                 text-white rounded-lg font-medium transition-colors shadow-sm"
      >
        <Plus className="w-5 h-5" />
        Quick Add Task
      </button>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg 
                     bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={projectId}
            onChange={e => setProjectId(e.target.value)}
            className="flex-1 px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-lg 
                     bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
          >
            {data.projects.map(p => (
              <option key={p.id} value={p.id}>
                {p.icon} {p.name}
              </option>
            ))}
          </select>

          <div className="flex gap-1">
            {(['low', 'medium', 'high', 'urgent'] as Priority[]).map(p => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={clsx(
                  'px-2 py-1 text-xs font-medium rounded transition-colors',
                  priority === p
                    ? p === 'urgent'
                      ? 'bg-red-500 text-white'
                      : p === 'high'
                      ? 'bg-orange-500 text-white'
                      : p === 'medium'
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                )}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={!title.trim()}
            className={clsx(
              'px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium',
              title.trim() ? 'hover:bg-blue-600' : 'opacity-50 cursor-not-allowed'
            )}
          >
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
