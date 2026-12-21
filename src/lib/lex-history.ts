import { createClient } from '@/lib/supabase/client';

export type LexMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isError?: boolean;
  partial?: boolean;
};

export type LexThread = {
  id: string;
  title: string;
  date: Date;
  messages?: LexMessage[];
  cursor?: string;
};

export const HISTORY_PAGE_SIZE = 40;
export const MAX_QUESTION_LENGTH = 6000;

export function isLexSchemaUnavailable(error: unknown) {
  if (!error || typeof error !== 'object' || !('code' in error)) return false;
  return ['PGRST205', '42P01'].includes(String(error.code));
}

export async function listLexThreads(ownerId: string, search = '', after?: Pick<LexThread, 'cursor' | 'id'>) {
  let query = createClient().from('lex_threads')
    .select('id,title,updated_at')
    .eq('user_id', ownerId);
  if (search) query = query.ilike('title', `%${search.replace(/[\\%_]/g, '\\$&')}%`);
  if (after?.cursor) {
    query = query.or(`updated_at.lt.${after.cursor},and(updated_at.eq.${after.cursor},id.lt.${after.id})`);
  }
  const { data, error } = await query
    .order('updated_at', { ascending: false }).order('id', { ascending: false })
    .limit(HISTORY_PAGE_SIZE);
  if (error) throw error;
  return (data ?? []).map((row): LexThread => ({
    id: row.id, title: row.title, date: new Date(row.updated_at), cursor: row.updated_at,
  }));
}

export async function readLexThread(ownerId: string, threadId: string) {
  const client = createClient();
  const messages: LexMessage[] = [];
  let after = 0;
  for (;;) {
    const { data, error } = await client.from('lex_messages')
      .select('id,role,content,created_at,sequence,partial')
      .eq('user_id', ownerId).eq('thread_id', threadId).gt('sequence', after)
      .order('sequence').limit(200);
    if (error) throw error;
    const batch = data ?? [];
    for (const row of batch) {
      messages.push({
        id: row.id, role: row.role, content: row.content,
        timestamp: new Date(row.created_at), partial: row.partial,
      });
    }
    if (batch.length < 200) return messages;
    after = batch[batch.length - 1].sequence;
  }
}

export async function createLexThread(ownerId: string, threadId: string, title: string) {
  const { error } = await createClient().from('lex_threads')
    .upsert({ id: threadId, user_id: ownerId, title }, { onConflict: 'id', ignoreDuplicates: true });
  if (error) throw error;
}

export async function appendLexMessages(ownerId: string, threadId: string, messages: LexMessage[]) {
  const rows = messages.filter((message) => !message.isError).map((message) => ({
    id: message.id, user_id: ownerId, thread_id: threadId, role: message.role,
    content: message.content, partial: !!message.partial,
  }));
  if (!rows.length) return;
  const { error } = await createClient().from('lex_messages')
    .upsert(rows, { onConflict: 'id', ignoreDuplicates: true });
  if (error) throw error;
}

export async function removeLexThread(ownerId: string, threadId: string) {
  const { data, error } = await createClient().from('lex_threads').delete().eq('user_id', ownerId).eq('id', threadId).select('id');
  if (error) throw error;
  if (!data?.length) throw new Error('No owned conversation matched.');
}
