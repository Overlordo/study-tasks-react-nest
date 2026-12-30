import type { Task } from './types';

export function filterTasks(tasks: Task[], query: string): Task[] {
  const search = query.trim().toLowerCase();
  return tasks.filter((task) => task.title.toLowerCase().includes(search));
}
