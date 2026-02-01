'use client';

import { ProjectCard, QuickAdd } from '@/components';
import { useData } from '@/context/DataContext';
import { useState } from 'react';

export default function ProjectsPage() {
  const { data } = useData();
  const [filter, setFilter] = useState<'all' | 'active' | 'planned' | 'on-hold' | 'completed'>('all');

  const filteredProjects =
    filter === 'all'
      ? data.projects
      : data.projects.filter(p => p.status === filter);

  const statusCounts = {
    all: data.projects.length,
    active: data.projects.filter(p => p.status === 'active').length,
    planned: data.projects.filter(p => p.status === 'planned').length,
    'on-hold': data.projects.filter(p => p.status === 'on-hold').length,
    completed: data.projects.filter(p => p.status === 'completed').length,
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            All Projects
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {data.projects.length} projects total
          </p>
        </div>
        <QuickAdd />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {(['all', 'active', 'planned', 'on-hold', 'completed'] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filter === status
                ? 'bg-blue-500 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
            <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-white/20">
              {statusCounts[status]}
            </span>
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500 dark:text-slate-400">
            No projects found with the selected filter.
          </p>
        </div>
      )}
    </div>
  );
}
