import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readLexStream } from '../src/lib/lex-stream.ts';

const packet = (content) => `data: ${JSON.stringify({ choices: [{ delta: { content } }] })}`;
function stream(text, chunkSize = 1) {
  const bytes = new TextEncoder().encode(text);
  return new ReadableStream({
    start(controller) {
      for (let i = 0; i < bytes.length; i += chunkSize) {
        controller.enqueue(bytes.slice(i, i + chunkSize));
      }
      controller.close();
    },
  });
}

test('keeps partial SSE lines and split UTF-8 during streaming', async () => {
  const updates = [];
  const body = stream(`: comment\r\n\r\n${packet('Pasal — ')}\r\n\r\n${packet('rujukan')}\n\ndata: [DONE]\n\n`);
  assert.equal(await readLexStream(body, (text) => updates.push(text)), 'Pasal — rujukan');
  assert.deepEqual(updates, ['Pasal — ', 'Pasal — rujukan']);
});

test('reads final event without a trailing newline', async () => {
  assert.equal(await readLexStream(stream(packet('Lex'), 7), () => {}), 'Lex');
});

test('surfaces an upstream stream error', async () => {
  await assert.rejects(readLexStream(stream('data: {"error":{"message":"test"}}\n\n'), () => {}));
});
