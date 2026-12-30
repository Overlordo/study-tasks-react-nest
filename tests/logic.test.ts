import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTitle } from '../server/src/tasks/normalizeTitle.ts';
import { filterTasks } from '../client/src/filterTasks.ts';
import { applyCreatedTask } from '../client/src/applyCreatedTask.ts';

test('Название: пустые строки и пробелы отклоняются', () => {
  assert.equal(normalizeTitle(''), null);
  assert.equal(normalizeTitle('   '), null);
  assert.equal(normalizeTitle(undefined), null);
  assert.equal(normalizeTitle(123), null);
});

test('Название: пробелы по краям удаляются', () => {
  assert.equal(normalizeTitle('  Повторить TypeScript  '), 'Повторить TypeScript');
});

test('Поиск: регистр не влияет, исходный массив не меняется', () => {
  const tasks = [{ id: 1, title: 'Повторить TypeScript' }, { id: 2, title: 'Решить пример' }];
  assert.deepEqual(filterTasks(tasks, ' TYPESCRIPT '), [tasks[0]]);
  assert.deepEqual(filterTasks(tasks, 'Python'), []);
  assert.deepEqual(filterTasks(tasks, ''), tasks);
  assert.equal(tasks.length, 2);
});

test('Ответ POST добавляется в состояние с id сервера', () => {
  const previous = [{ id: 1, title: 'Первая задача' }];
  const created = { id: 2, title: 'Новая задача' };
  assert.deepEqual(applyCreatedTask(previous, created), [previous[0], created]);
  assert.equal(previous.length, 1);
});

test('После перезапуска сервера старые записи не добавляются повторно', () => {
  const previous = [{ id: 1, title: 'Старая задача' }, { id: 2, title: 'Другая задача' }];
  const created = { id: 1, title: 'Новая задача' };
  assert.deepEqual(applyCreatedTask(previous, created), [created]);
});
