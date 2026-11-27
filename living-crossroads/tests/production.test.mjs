import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createInterface } from 'node:readline';
import { test } from 'node:test';

const username = 'test-operator';
const password = 'test-only-password-for-local-ci';
const authorization = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');

test('production server protects the standalone app and bounds AI requests', { timeout: 15_000 }, async (t) => {
  let providerCalls = 0;
  const provider = createServer((req, res) => {
    providerCalls++;
    req.resume();
    res.writeHead(400, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: { code: 400, message: 'private provider detail' } }));
  });
  t.after(() => provider.close());
  await new Promise((resolve, reject) => {
    provider.once('error', reject);
    provider.listen(0, '127.0.0.1', resolve);
  });

  const server = spawn(process.execPath, ['--import', 'tsx', 'server.ts'], {
    env: {
      ...process.env,
      NODE_ENV: 'production',
      HOST: '127.0.0.1',
      PORT: '0',
      GRIMOIRE_USERNAME: username,
      GRIMOIRE_PASSWORD: password,
      GOOGLE_GEMINI_BASE_URL: `http://127.0.0.1:${provider.address().port}`,
      GEMINI_API_KEY: 'mock-provider-key',
      GEMINI_INTENT_MODEL: 'test-intent-model',
      GEMINI_TTS_MODEL: '',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
    signal: t.signal,
  });
  t.after(() => server.kill());
  const port = await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.once('exit', (code) => reject(new Error(`Server exited with code ${code}`)));
    const lines = createInterface({ input: server.stdout });
    lines.on('line', (line) => {
      const match = /listening on 127\.0\.0\.1:(\d+)$/.exec(line);
      if (match) {
        lines.close();
        resolve(match[1]);
      }
    });
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  const post = (path, body, headers = {}) => fetch(baseUrl + path, {
    method: 'POST',
    headers: { authorization, 'content-type': 'application/json', ...headers },
    body,
  });

  assert.equal((await fetch(baseUrl)).status, 401);
  const page = await fetch(baseUrl, { headers: { authorization } });
  assert.equal(page.status, 200);
  assert.match(await page.text(), /id="root"/);
  for (const path of ['/api/tts', '/api/analyze-intent']) {
    const denied = await post(path, '{}', { authorization: 'Basic invalid' });
    assert.equal(denied.status, 401);
    assert.match(denied.headers.get('www-authenticate'), /^Basic /);
    assert.equal((await post(path, '{}', { 'sec-fetch-site': 'cross-site' })).status, 403);
    assert.equal((await post(path, '{}', { 'content-type': 'text/plain' })).status, 415);
  }

  assert.equal((await post('/api/tts', JSON.stringify({ text: 'x'.repeat(65_536) }))).status, 413);
  assert.equal((await post('/api/tts', JSON.stringify({ text: 'x'.repeat(8_001) }))).status, 400);
  assert.equal((await post('/api/tts', JSON.stringify({ text: 'test', style: 'x'.repeat(257) }))).status, 400);
  assert.equal((await post('/api/tts', JSON.stringify({ text: 'test', voiceName: 'invalid voice' }))).status, 400);
  assert.equal((await post('/api/analyze-intent', JSON.stringify({ statement: 'x'.repeat(4_001) }))).status, 400);
  assert.equal((await post('/api/analyze-intent', '{')).status, 400);
  assert.equal(providerCalls, 0);
  const upstreamFailure = await post('/api/analyze-intent', '{"statement":"test"}');
  assert.equal(upstreamFailure.status, 502);
  assert.deepEqual(await upstreamFailure.json(), { error: 'Intent analysis is temporarily unavailable.' });
  assert.equal(providerCalls, 1);
  assert.equal((await post('/api/tts', '{"text":"test"}')).status, 503);
  assert.equal((await post('/api/tts', '{"text":"test"}')).status, 503);
  assert.equal((await post('/api/tts', '{"text":"test"}')).status, 503);
  const throttled = await post('/api/tts', '{"text":"test"}');
  assert.equal(throttled.status, 429);
  assert.ok(Number(throttled.headers.get('retry-after')) > 0);
  assert.equal(providerCalls, 1);
});
