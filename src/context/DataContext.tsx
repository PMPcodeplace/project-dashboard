'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { DashboardData, Task, Project, Activity, TaskStatus, Priority } from '@/types';
import { initialData } from '@/data/initial-data';

interface DataContextType {
  data: DashboardData;
  // Task operations
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, newStatus: TaskStatus) => void;
  // Project operations
  getProject: (id: string) => Project | undefined;
  getTasksByProject: (projectId: string) => Task[];
  getTasksByStatus: (status: TaskStatus) => Task[];
  // Stats
  getProjectStats: (projectId: string) => { total: number; done: number; inProgress: number };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const STORAGE_KEY = 'project-dashboard-data';

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DashboardData>(initialData);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setData(parsed);
      } catch {
        console.error('Failed to parse stored data');
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on data change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [data, isLoaded]);

  const addActivity = useCallback((activity: Omit<Activity, 'id' | 'timestamp'>) => {
    const newActivity: Activity = {
      ...activity,
      id: uuidv4(),
      timestamp: new Date().toISOString(),
    };
    setData(prev => ({
      ...prev,
      activities: [newActivity, ...prev.activities].slice(0, 50), // Keep last 50
    }));
  }, []);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      ...task,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now,
    };
    setData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
    addActivity({
      type: 'task_created',
      taskId: newTask.id,
      taskTitle: newTask.title,
      projectId: newTask.projectId,
    });
  }, [addActivity]);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      ),
    }));
    const task = data.tasks.find(t => t.id === id);
    if (task) {
      addActivity({
        type: 'task_updated',
        taskId: id,
        taskTitle: updates.title || task.title,
        projectId: updates.projectId || task.projectId,
        details: 'Task updated',
      });
    }
  }, [data.tasks, addActivity]);

  const deleteTask = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(task => task.id !== id),
    }));
  }, []);

  const moveTask = useCallback((taskId: string, newStatus: TaskStatus) => {
    const task = data.tasks.find(t => t.id === taskId);
    if (!task || task.status === newStatus) return;

    const updates: Partial<Task> = {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    };
    
    if (newStatus === 'done' && task.status !== 'done') {
      updates.completedAt = new Date().toISOString();
    } else if (newStatus !== 'done') {
      updates.completedAt = undefined;
    }

    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(t =>
        t.id === taskId ? { ...t, ...updates } : t
      ),
    }));

    addActivity({
      type: newStatus === 'done' ? 'task_completed' : 'task_moved',
      taskId,
      taskTitle: task.title,
      projectId: task.projectId,
      details: newStatus === 'done' ? undefined : `Moved to ${newStatus.replace('-', ' ')}`,
    });
  }, [data.tasks, addActivity]);

  const getProject = useCallback((id: string) => {
    return data.projects.find(p => p.id === id);
  }, [data.projects]);

  const getTasksByProject = useCallback((projectId: string) => {
    return data.tasks.filter(t => t.projectId === projectId);
  }, [data.tasks]);

  const getTasksByStatus = useCallback((status: TaskStatus) => {
    return data.tasks.filter(t => t.status === status);
  }, [data.tasks]);

  const getProjectStats = useCallback((projectId: string) => {
    const tasks = data.tasks.filter(t => t.projectId === projectId);
    return {
      total: tasks.length,
      done: tasks.filter(t => t.status === 'done').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
    };
  }, [data.tasks]);

  if (!isLoaded) {
    return null;
  }

  return (
    <DataContext.Provider
      value={{
        data,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
        getProject,
        getTasksByProject,
        getTasksByStatus,
        getProjectStats,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
