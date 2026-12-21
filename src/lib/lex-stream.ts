/**
 * Reads the OpenAI-compatible SSE response returned by /api/lex-ai.
 * Transport chunks can end inside a JSON line or a UTF-8 character.
 */
export async function readLexStream(
  body: ReadableStream<Uint8Array>,
  onText: (content: string) => void,
): Promise<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  let text = '';
  let completed = false;

  function readLine(line: string) {
    if (!line.startsWith('data:')) return;
    const payload = line.slice(5).trim();
    if (!payload) return;
    if (payload === '[DONE]') {
      completed = true;
      return;
    }
    const packet = JSON.parse(payload);
    if (packet.error) throw new Error('Lex AI stream returned an error.');
    const delta = packet.choices?.[0]?.delta?.content;
    if (typeof delta === 'string') {
      text += delta;
      onText(text);
    }
  }

  try {
    while (!completed) {
      const { value, done } = await reader.read();
      pending += decoder.decode(value, { stream: !done });
      const lines = pending.split('\n');
      pending = lines.pop() ?? '';
      for (const line of lines) {
        readLine(line);
        if (completed) break;
      }
      if (done) {
        if (!completed && pending) readLine(pending);
        break;
      }
    }
    return text;
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
