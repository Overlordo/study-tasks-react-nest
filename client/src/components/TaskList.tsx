import type { Task } from '../types';

interface Props {
  tasks: Task[];
  total: number;
}

export default function TaskList({ tasks, total }: Props) {
  if (total === 0) {
    return <p className="empty" role="status">Список пока пуст. Добавьте первую задачу.</p>;
  }
  if (tasks.length === 0) {
    return <p className="empty" role="status">По вашему запросу ничего не найдено.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <span className="task-dot" aria-hidden="true" />
          <span>{task.title}</span>
        </li>
      ))}
    </ul>
  );
}
