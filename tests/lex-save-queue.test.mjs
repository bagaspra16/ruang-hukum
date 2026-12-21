import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LexSaveQueue } from '../src/lib/lex-save-queue.ts';

test('preserves write order when later messages arrive during a sync', async () => {
  const queue = new LexSaveQueue();
  const sent = [];
  let unblock;
  const gate = new Promise((resolve) => { unblock = resolve; });
  queue.push('question');
  const flush = queue.flush(async (item) => {
    sent.push(item);
    await gate;
  });
  queue.push('answer');
  assert.equal(queue.flush(async () => assert.fail('must not start a second writer')), flush);
  unblock();
  await flush;
  assert.deepEqual(sent, ['question', 'answer']);
  assert.equal(queue.size, 0);
});

test('retries the failed head without dropping or repeating committed messages', async () => {
  const queue = new LexSaveQueue();
  const sent = [];
  for (const item of ['question', 'answer', 'follow-up']) queue.push(item);
  await assert.rejects(queue.flush(async (item) => {
    if (item === 'answer') throw Error('offline');
    sent.push(item);
  }), /offline/);
  assert.equal(queue.size, 2);
  assert.equal(queue.some((item) => item === 'question'), false);
  await queue.flush(async (item) => { sent.push(item); });
  assert.deepEqual(sent, ['question', 'answer', 'follow-up']);
  assert.equal(queue.size, 0);
});
