'use client';

import { use } from 'react';
import { useData } from '@/context/DataContext';
import { KanbanBoard, QuickAdd } from '@/components';
import { STATUS_COLORS } from '@/types';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import clsx from 'clsx';

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getProject, getProjectStats } = useData();
  
  const project = getProject(id);
  const stats = getProjectStats(id);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          Project not found
        </h1>
        <Link href="/projects" className="text-blue-500 hover:underline">
          ← Back to projects
        </Link>
      </div>
    );
  }

  const progress = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className="max-w-full space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400 
                     hover:text-slate-700 dark:hover:text-slate-200 mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to projects
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{project.icon}</span>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {project.name}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span
                  className={clsx(
                    'inline-block px-2 py-0.5 rounded text-xs font-medium text-white',
                    STATUS_COLORS[project.status]
                  )}
                >
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1).replace('-', ' ')}
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-sm">
                  {project.description}
                </span>
              </div>
            </div>
          </div>
        </div>
        <QuickAdd />
      </div>

      {/* Stats bar */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-6 text-sm">
            <span className="text-slate-500 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-slate-100">{stats.total}</strong> total tasks
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              <strong className="text-green-500">{stats.done}</strong> completed
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              <strong className="text-blue-500">{stats.inProgress}</strong> in progress
            </span>
          </div>
          <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {progress}% complete
          </span>
        </div>
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              backgroundColor: project.color,
            }}
          />
        </div>
      </div>

      {/* Kanban board filtered to this project */}
      <KanbanBoard projectFilter={id} />
    </div>
  );
}
