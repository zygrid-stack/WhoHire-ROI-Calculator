import React, { useMemo, useState } from 'react';
import { Check, Plus, Search, Trash2, X } from 'lucide-react';
import type { TaskFilter, TaskItem, TaskPriority } from '../types';

interface TasksViewProps {
  tasks: TaskItem[];
  onAddTask: (title: string, priority: TaskPriority) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onClearCompleted: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Low',
  normal: 'Normal',
  high: 'High',
};

export function TasksView({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onClearCompleted,
  inputRef,
}: TasksViewProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('normal');
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return {
      total: tasks.length,
      active: tasks.length - completed,
      completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      if (filter === 'active' && task.completed) return false;
      if (filter === 'completed' && !task.completed) return false;
      if (query && !task.title.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [tasks, filter, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddTask(trimmed, priority);
    setTitle('');
    setPriority('normal');
  };

  return (
    <section aria-labelledby="tasks-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h1
            id="tasks-heading"
            className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-slate-100"
          >
            Tasks
          </h1>
          <p className="mt-1 text-sm text-neutral-600 dark:text-slate-400">
            Organize your daily priorities and track progress locally.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-slate-400 font-mono tabular-nums">
          <span>{counts.total} total</span>
          <span aria-hidden="true">·</span>
          <span>{counts.active} active</span>
          <span aria-hidden="true">·</span>
          <span>{counts.completed} completed</span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center"
      >
        <label htmlFor="new-task-input" className="sr-only">
          Task description
        </label>
        <input
          ref={inputRef}
          id="new-task-input"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task to your list..."
          className="min-h-[42px] flex-1 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-600 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-900"
        />

        <div className="flex items-center gap-2">
          <label htmlFor="new-task-priority" className="sr-only">
            Priority
          </label>
          <select
            id="new-task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="min-h-[42px] rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-medium text-neutral-700 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="low">Low priority</option>
            <option value="normal">Normal priority</option>
            <option value="high">High priority</option>
          </select>

          <button
            type="submit"
            disabled={!title.trim()}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus-visible:ring-offset-slate-900 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Task</span>
          </button>
        </div>
      </form>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter tasks..."
            aria-label="Filter tasks"
            className="min-h-[40px] w-full rounded-lg border border-neutral-200 bg-white pl-9 pr-8 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/20 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-neutral-400 hover:text-neutral-700 dark:text-slate-500 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Filter tasks by status"
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {(['all', 'active', 'completed'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`min-h-[32px] rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  filter === status
                    ? 'bg-white text-neutral-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-neutral-600 hover:text-neutral-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {counts.completed > 0 && (
            <button
              type="button"
              onClick={onClearCompleted}
              className="min-h-[40px] rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 hover:text-neutral-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Clear Completed
            </button>
          )}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-neutral-900 dark:text-slate-100">
            {tasks.length === 0 ? 'No tasks yet' : 'No matching tasks'}
          </p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-slate-400">
            {tasks.length === 0
              ? 'Add your first task above to get started.'
              : 'Try adjusting your search query or status filter.'}
          </p>
          {(searchQuery || filter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilter('all');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between gap-4 px-4 py-3 transition-colors duration-150 hover:bg-neutral-50/80 dark:hover:bg-slate-800/40"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  aria-label={
                    task.completed
                      ? `Mark "${task.title}" as incomplete`
                      : `Mark "${task.title}" as complete`
                  }
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${
                    task.completed
                      ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                      : 'border-neutral-300 bg-white hover:border-blue-600 dark:border-slate-600 dark:bg-slate-950 dark:hover:border-blue-500'
                  }`}
                >
                  {task.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>

                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-sm font-medium ${
                      task.completed
                        ? 'text-neutral-400 line-through dark:text-slate-500'
                        : 'text-neutral-900 dark:text-slate-100'
                    }`}
                  >
                    {task.title}
                  </p>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-neutral-500 dark:text-slate-400">
                    <span
                      className={
                        task.priority === 'high' && !task.completed
                          ? 'font-medium text-amber-700 dark:text-amber-400'
                          : ''
                      }
                    >
                      {PRIORITY_LABELS[task.priority]} priority
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{task.createdAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{task.completed ? 'Completed' : 'Open'}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                aria-label={`Delete "${task.title}"`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors duration-150 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 dark:text-slate-500 dark:hover:bg-red-950/50 dark:hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
