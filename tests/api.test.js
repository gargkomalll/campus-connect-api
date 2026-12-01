import './setup.js';
import assert from 'node:assert/strict';
import { after, test } from 'node:test';

process.env.NODE_ENV = 'test';

const [{ app }, { pool }] = await Promise.all([
  import('../server.js'),
  import('../db/pool.js'),
]);
const server = app.listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  await pool.end();
});

test('health endpoint reports that the API is running', async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('events endpoint reads the initialized database', async () => {
  const response = await fetch(`${baseUrl}/events`);
  assert.equal(response.status, 200);
  assert.ok(Array.isArray(await response.json()));
});
