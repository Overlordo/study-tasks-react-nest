import assert from 'node:assert/strict';

const url = 'http://localhost:5173/api/tasks';
async function list() {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  return response.json();
}
async function post(title) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
}

const before = await list();
for (const title of ['', '   ']) {
  const response = await post(title);
  assert.equal(response.status, 400);
  assert.deepEqual(await list(), before);
  console.log(`POST ${JSON.stringify(title)}: 400, список не изменился`);
}

const response = await post('Проверка API');
assert.equal(response.status, 201);
const created = await response.json();
assert.equal(created.title, 'Проверка API');
const after = await list();
assert.deepEqual(after, [...before, created]);
console.log('POST: 201, повторный GET содержит созданную запись:', created);
