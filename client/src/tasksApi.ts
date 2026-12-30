import type { Task } from './types';

const API_URL = '/api/tasks';

export async function getTasks(signal?: AbortSignal): Promise<Task[]> {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Ошибка загрузки (${response.status})`);
  }
  return response.json();
}

export async function createTask(title: string): Promise<Task> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) {
    throw new Error(`Не удалось добавить задачу (${response.status})`);
  }
  return response.json();
}
