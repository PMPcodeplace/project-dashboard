'use client';

import { DashboardStats, UpcomingDeadlines, RecentActivity, QuickAdd, ProjectCard } from '@/components';
import { useData } from '@/context/DataContext';

export default function DashboardPage() {
  const { data } = useData();
  const activeProjects = data.projects.filter(p => p.status === 'active');

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Welcome back, James 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Here&apos;s what&apos;s happening across your projects
          </p>
        </div>
        <QuickAdd />
      </div>

      {/* Stats */}
      <DashboardStats />

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column - Projects */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Active Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {activeProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Right column - Activity & Deadlines */}
        <div className="space-y-6">
          <UpcomingDeadlines />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
