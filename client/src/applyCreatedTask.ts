import type { Task } from './types';

export function applyCreatedTask(tasks: Task[], created: Task): Task[] {
  // Если сервер снова начал выдавать старые id, его массив был сброшен.
  if (tasks.some((task) => task.id >= created.id)) {
    return [created];
  }
  return [...tasks, created];
}
