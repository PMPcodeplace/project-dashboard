'use client';

import { useState } from 'react';
import { KanbanBoard, QuickAdd } from '@/components';
import { useData } from '@/context/DataContext';

export default function BoardPage() {
  const { data } = useData();
  const [projectFilter, setProjectFilter] = useState<string>('');

  return (
    <div className="max-w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Kanban Board
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Drag and drop tasks between columns
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* Project filter */}
          <select
            value={projectFilter}
            onChange={e => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg 
                     bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Projects</option>
            {data.projects.map(p => (
              <option key={p.id} value={p.id}>
                {p.icon} {p.name}
              </option>
            ))}
          </select>
          <QuickAdd />
        </div>
      </div>

      {/* Board */}
      <KanbanBoard projectFilter={projectFilter || undefined} />
    </div>
  );
}
