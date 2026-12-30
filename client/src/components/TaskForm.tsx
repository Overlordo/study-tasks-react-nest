import { useState } from 'react';
import type { FormEvent } from 'react';

interface Props {
  onAdd: (title: string) => Promise<void>;
  disabled: boolean;
  sending: boolean;
}

export default function TaskForm({ onAdd, disabled, sending }: Props) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled || sending) return;
    setError('');

    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError('Введите название задачи.');
      return;
    }

    try {
      await onAdd(cleanTitle);
      setTitle('');
    } catch {
      setError('Не удалось добавить задачу. Проверьте, запущен ли сервер.');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="task-title">Новая задача</label>
      <div className="form-row">
        <input
          id="task-title"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setError('');
          }}
          placeholder="Например, повторить TypeScript"
          readOnly={sending}
          aria-invalid={Boolean(error) && !title.trim()}
          aria-describedby={error ? 'form-error' : undefined}
        />
        <button type="submit" disabled={disabled || sending}>
          {sending ? 'Добавление...' : 'Добавить'}
        </button>
      </div>
      {error && <p id="form-error" className="error" role="alert">{error}</p>}
    </form>
  );
}
