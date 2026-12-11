export type WorkspaceView = 'tasks' | 'notes' | 'icons' | 'counter';

export type TaskPriority = 'low' | 'normal' | 'high';

export type TaskFilter = 'all' | 'active' | 'completed';

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  priority: TaskPriority;
  createdAt: string;
}
