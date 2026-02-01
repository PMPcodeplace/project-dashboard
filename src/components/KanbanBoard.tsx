'use client';

import { useState, useCallback } from 'react';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';
import { Task, COLUMNS, TaskStatus } from '@/types';
import { useData } from '@/context/DataContext';
import { TaskCard } from './TaskCard';
import { TaskModal } from './TaskModal';
import { Plus } from 'lucide-react';
import clsx from 'clsx';

interface KanbanBoardProps {
  projectFilter?: string;
}

export function KanbanBoard({ projectFilter }: KanbanBoardProps) {
  const { data, moveTask } = useData();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [addingToColumn, setAddingToColumn] = useState<TaskStatus | null>(null);

  // Filter tasks
  const tasks = projectFilter
    ? data.tasks.filter(t => t.projectId === projectFilter)
    : data.tasks;

  const getColumnTasks = useCallback(
    (status: TaskStatus) => {
      return tasks
        .filter(t => t.status === status)
        .sort((a, b) => {
          // Sort by priority (urgent first) then by due date
          const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
          if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
          }
          if (a.dueDate && b.dueDate) {
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          }
          return 0;
        });
    },
    [tasks]
  );

  const onDragEnd = useCallback(
    (result: DropResult) => {
      const { destination, source, draggableId } = result;

      if (!destination) return;
      if (
        destination.droppableId === source.droppableId &&
        destination.index === source.index
      ) {
        return;
      }

      moveTask(draggableId, destination.droppableId as TaskStatus);
    },
    [moveTask]
  );

  const columnColors: Record<TaskStatus, string> = {
    backlog: 'border-slate-400',
    'in-progress': 'border-blue-500',
    review: 'border-orange-500',
    done: 'border-green-500',
  };

  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 min-h-[calc(100vh-200px)]">
          {COLUMNS.map(column => {
            const columnTasks = getColumnTasks(column.id);
            return (
              <div
                key={column.id}
                className={clsx(
                  'flex-shrink-0 w-80 bg-slate-100 dark:bg-slate-900 rounded-xl p-3 border-t-4',
                  columnColors[column.id]
                )}
              >
                {/* Column header */}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    {column.title}
                    <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs px-2 py-0.5 rounded-full">
                      {columnTasks.length}
                    </span>
                  </h3>
                  <button
                    onClick={() => setAddingToColumn(column.id)}
                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors"
                  >
                    <Plus className="w-5 h-5 text-slate-500 dark:text-slate-400" />
                  </button>
                </div>

                {/* Tasks */}
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={clsx(
                        'space-y-3 min-h-[200px] transition-colors rounded-lg p-1',
                        snapshot.isDraggingOver && 'bg-slate-200/50 dark:bg-slate-800/50'
                      )}
                    >
                      {columnTasks.map((task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                            >
                              <TaskCard
                                task={task}
                                onEdit={setEditingTask}
                                isDragging={snapshot.isDragging}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>

      {/* Edit modal */}
      {editingTask && (
        <TaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
        />
      )}

      {/* Add modal */}
      {addingToColumn && (
        <TaskModal
          initialStatus={addingToColumn}
          initialProject={projectFilter}
          onClose={() => setAddingToColumn(null)}
        />
      )}
    </>
  );
}
