import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { filterTasks } from './filterTasks';
import { applyCreatedTask } from './applyCreatedTask';
import { createTask, getTasks } from './tasksApi';
import type { Task } from './types';

export default function App() {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getTasks(controller.signal)
      .then((list) => {
        if (!controller.signal.aborted) setTasks(list);
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadFailed(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  function reloadTasks() {
    setLoadFailed(false);
    setLoading(true);
    setAttempt((value) => value + 1);
  }

  async function addTask(title: string) {
    setSaving(true);
    try {
      const created = await createTask(title);
      setTasks((previous) => applyCreatedTask(previous ?? [], created));
      setQuery('');
      reloadTasks();
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Мой список</p>
        <h1>Учебные задачи</h1>
        <p className="subtitle">Записывайте то, что нужно сделать или повторить.</p>
      </header>

      <section className="panel" aria-label="Добавление задачи">
        <TaskForm onAdd={addTask} disabled={loading} sending={saving} />
      </section>

      <section className="panel" aria-label="Список задач">
        <div className="list-header">
          <h2>Задачи</h2>
          {tasks !== null && <span className="count">{tasks.length}</span>}
        </div>
        <label className="search-label" htmlFor="search">Поиск по названию</label>
        <input id="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск..." />
        {tasks !== null && <TaskList tasks={filterTasks(tasks, query)} total={tasks.length} />}
        {loading && (
          <p className="empty" role="status">{tasks === null ? 'Загрузка...' : 'Обновление списка...'}</p>
        )}
        {loadFailed && (
          <div className="load-error">
            <p className="error" role={tasks === null ? 'alert' : 'status'}>
              {tasks === null
                ? 'Не удалось загрузить список. Проверьте подключение к серверу.'
                : 'Не удалось обновить список. Показаны последние полученные задачи.'}
            </p>
            <button type="button" className="secondary" disabled={saving} onClick={reloadTasks}>
              Повторить загрузку
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
