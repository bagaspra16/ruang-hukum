'use client';

import { Suspense, useState, useRef, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { LEX_SAMPLE_QUESTIONS } from '@/lib/lex-examples';
import { LexSaveQueue } from '@/lib/lex-save-queue';
import { readLexStream } from '@/lib/lex-stream';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import {
  appendLexMessages, createLexThread, isLexSchemaUnavailable, listLexThreads, readLexThread, removeLexThread,
  HISTORY_PAGE_SIZE, MAX_QUESTION_LENGTH, type LexMessage as Message, type LexThread,
} from '@/lib/lex-history';
import './workspace.css';
import { toast } from 'sonner';
import {
  ArrowDown, ArrowUp, ArrowUpRight, BookOpen, Briefcase, CircleCheck, CloudOff, Copy, FileText, Gavel,
  Home, MessageSquare, PanelLeft, Plus, RotateCcw, Scale, Search, Sparkles,
  Square, SquarePen, Trash2, Users, X,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// ─── Types ────────────────────────────────────────────────────────────────────

interface SuggestedPrompt {
  icon: React.ElementType;
  label: string;
  prompt: string;
  category: string;
}

// ─── Copy / i18n ──────────────────────────────────────────────────────────────

const copy = {
  id: {
    title: 'Lex AI',
    subtitle: 'Ruang Riset & Edukasi Hukum Indonesia',
    placeholder: 'Ajukan pertanyaan hukum, pasal, atau konsep yang ingin dipelajari...',
    send: 'Kirim',
    stop: 'Hentikan',
    thinking: 'Menelaah dasar hukum yang relevan...',
    newChat: 'Percakapan Baru',
    clearChat: 'Hapus',
    copy: 'Salin',
    copied: 'Disalin',
    retry: 'Ulangi',
    historyLabel: 'Riwayat Riset',
    noHistory: 'Belum ada riwayat percakapan',
    disclaimer:
      'Lex AI adalah asisten edukasi hukum, bukan advokat berlisensi. Informasi bersifat umum dan tidak menggantikan konsultasi hukum profesional.',
    suggestedTitle: 'Topik & Pertanyaan Terkurasi',
    welcomeTitle: 'Pahami hukum, satu pertanyaan dalam satu waktu.',
    welcomeDesc:
      'Asisten riset hukum Indonesia untuk membantu memahami asas, peraturan perundang-undangan, dan penerapan praktis secara terstruktur.',
    errorMsg: 'Maaf, terjadi gangguan saat memproses pertanyaan Anda. Silakan coba ulangi.',
    jumpToLatest: 'Kembali ke terbaru',
    enterHint: 'Enter untuk kirim · Shift + Enter baris baru',
  },
  en: {
    title: 'Lex AI',
    subtitle: 'Indonesian Legal Research & Education Workspace',
    placeholder: 'Ask a legal question, statute, or concept to explore...',
    send: 'Send',
    stop: 'Stop',
    thinking: 'Reviewing relevant legal foundations...',
    newChat: 'New Conversation',
    clearChat: 'Clear',
    copy: 'Copy',
    copied: 'Copied',
    retry: 'Retry',
    historyLabel: 'Research History',
    noHistory: 'No conversation history yet',
    disclaimer:
      'Lex AI is an educational legal assistant, not a licensed attorney. Responses provide general legal information, not professional representation.',
    suggestedTitle: 'Curated Questions & Topics',
    welcomeTitle: 'Understand the law, one question at a time.',
    welcomeDesc:
      'An Indonesian legal education assistant helping you explore principles, statutory foundations, and practical applications clearly.',
    errorMsg: 'Sorry, an error occurred while processing your question. Please try again.',
    jumpToLatest: 'Jump to latest',
    enterHint: 'Enter to send · Shift + Enter for new line',
  },
};

// ─── Suggested Prompts ────────────────────────────────────────────────────────

const suggestedPrompts: SuggestedPrompt[] = [
  {
    icon: Briefcase,
    label: 'Pendirian PT',
    prompt:
      'Apa saja syarat dan prosedur mendirikan PT (Perseroan Terbatas) di Indonesia setelah UU Cipta Kerja? Sebutkan dasar hukum, modal minimum, dan kewajiban hukumnya.',
    category: 'bisnis',
  },
  {
    icon: Briefcase,
    label: 'Kepailitan & PKPU',
    prompt:
      'Apa perbedaan antara Kepailitan dan PKPU (Penundaan Kewajiban Pembayaran Utang)? Bagaimana prosedurnya berdasarkan UU No. 37/2004?',
    category: 'bisnis',
  },
  {
    icon: Users,
    label: 'PHK & Pesangon',
    prompt:
      'Bagaimana aturan PHK dan perhitungan pesangon berdasarkan PP No. 35/2021 (turunan UU Cipta Kerja)? Apa saja hak pekerja yang di-PHK sepihak?',
    category: 'ketenagakerjaan',
  },
  {
    icon: Users,
    label: 'PKWT vs PKWTT',
    prompt:
      'Apa perbedaan hukum antara PKWT (kontrak) dan PKWTT (tetap)? Kapan PKWT bisa diubah menjadi PKWTT demi hukum berdasarkan PP No. 35/2021?',
    category: 'ketenagakerjaan',
  },
  {
    icon: Home,
    label: 'HM, HGB & HGU',
    prompt:
      'Apa perbedaan Hak Milik, HGB, dan HGU berdasarkan UUPA No. 5/1960 dan PP No. 18/2021? Siapa yang bisa memiliki masing-masing hak tersebut?',
    category: 'pertanahan',
  },
  {
    icon: Home,
    label: 'Sengketa Tanah',
    prompt:
      'Bagaimana prosedur penyelesaian sengketa tanah di Indonesia? Apa saja jalur yang tersedia: mediasi BPN, gugatan perdata, atau PTUN?',
    category: 'pertanahan',
  },
  {
    icon: Gavel,
    label: 'KUHP Baru 2026',
    prompt:
      'Apa saja perubahan penting dalam KUHP baru (UU No. 1/2023) yang berlaku mulai 2 Januari 2026? Apa perbedaannya dengan KUHP lama (WvS)?',
    category: 'pidana',
  },
  {
    icon: Gavel,
    label: 'Praperadilan',
    prompt:
      'Apa yang dimaksud dengan praperadilan dalam KUHAP? Apa saja objek praperadilan dan bagaimana prosedur pengajuannya?',
    category: 'pidana',
  },
  {
    icon: FileText,
    label: 'Syarat Sah Kontrak',
    prompt:
      'Jelaskan 4 syarat sahnya perjanjian berdasarkan Pasal 1320 KUHPerdata. Apa akibat hukum jika salah satu syarat tidak terpenuhi (batal demi hukum vs. dapat dibatalkan)?',
    category: 'perdata',
  },
  {
    icon: FileText,
    label: 'Wanprestasi & PMH',
    prompt:
      'Apa perbedaan antara Wanprestasi (Pasal 1243 KUHPerdata) dan Perbuatan Melawan Hukum/PMH (Pasal 1365 KUHPerdata)? Bagaimana cara menuntut ganti rugi masing-masing?',
    category: 'perdata',
  },
  {
    icon: BookOpen,
    label: 'Hukum Waris',
    prompt:
      'Bagaimana sistem hukum waris di Indonesia? Jelaskan perbedaan antara waris BW (KUHPerdata), waris Islam (KHI), dan waris adat beserta dasar hukumnya.',
    category: 'perdata',
  },
  {
    icon: Scale,
    label: 'Gugatan Perdata',
    prompt:
      'Bagaimana prosedur lengkap mengajukan gugatan perdata di Pengadilan Negeri? Jelaskan dari tahap pendaftaran, mediasi wajib (PERMA No. 1/2016), persidangan, hingga putusan.',
    category: 'acara',
  },
  {
    icon: Scale,
    label: 'Judicial Review MK',
    prompt:
      'Bagaimana prosedur pengujian undang-undang (judicial review) di Mahkamah Konstitusi? Siapa yang berhak mengajukan dan apa syarat legal standing-nya?',
    category: 'tata-negara',
  },
  {
    icon: Sparkles,
    label: 'UU ITE Revisi 2024',
    prompt:
      'Apa saja perubahan dalam UU ITE No. 1/2024 (revisi terbaru)? Bagaimana perubahan Pasal 27 tentang pencemaran nama baik dan apa sanksi pidananya?',
    category: 'siber',
  },
  {
    icon: Sparkles,
    label: 'Perlindungan Konsumen',
    prompt:
      'Apa hak-hak konsumen berdasarkan UU No. 8/1999? Bagaimana mekanisme pengaduan ke BPSK dan apa bedanya dengan gugatan ke pengadilan?',
    category: 'konsumen',
  },
  {
    icon: BookOpen,
    label: 'Hak Cipta & Paten',
    prompt:
      'Apa perbedaan antara Hak Cipta (UU No. 28/2014) dan Paten (UU No. 13/2016) di Indonesia? Kapan perlindungan mulai berlaku dan berapa lama masa perlindungannya?',
    category: 'hki',
  },
];

// ─── Editorial Markdown Renderer ──────────────────────────────────────────────

function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="markdown-content space-y-2">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: () => null,
          h1: ({ children }) => (
            <h2 className="text-xl sm:text-[1.35rem] font-serif font-semibold text-[var(--oxblood)] mt-5 mb-2.5 pb-2 border-b border-[var(--border-hairline)]">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h2 className="text-lg font-serif font-semibold text-[var(--oxblood)] mt-4 mb-2 pb-1 border-b border-[var(--border-subtle)] flex items-baseline gap-2">
              <span className="text-[var(--antique-gold)] text-sm font-normal">§</span>
              <span>{children}</span>
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-sm sm:text-[15px] font-serif font-semibold text-[var(--burgundy)] mt-3.5 mb-1.5">
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--ink)] mt-3 mb-1">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="text-[13.5px] sm:text-sm text-[var(--ink)] leading-[1.7] mb-3 last:mb-0">
              {children}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-[var(--oxblood)] bg-[var(--ivory)] px-1 py-0.5 rounded-[2px]">
              {children}
            </strong>
          ),
          em: ({ children }) => <em className="italic text-[var(--ink-muted)]">{children}</em>,
          ul: ({ children }) => (
            <ul className="list-disc ps-5 space-y-1.5 my-2.5 text-[13.5px] sm:text-sm text-[var(--ink)]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="space-y-2 my-2.5 pl-4 list-decimal text-[13.5px] sm:text-sm text-[var(--ink)]">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="ps-1 leading-[1.65] text-[var(--ink)]">{children}</li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-3.5 border-l-2 border-[var(--burgundy)] bg-[var(--ivory)] px-4 py-3 text-[13px] sm:text-sm text-[var(--ink)] italic">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-4 border border-[var(--border-hairline)] rounded-[2px]">
              <table className="w-full text-left text-xs border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-[var(--oxblood)] text-white text-[11px] font-semibold uppercase tracking-wider">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-[var(--border-hairline)] bg-white">{children}</tbody>
          ),
          tr: ({ children }) => (
            <tr className="hover:bg-[var(--ivory-surface)] transition-colors">{children}</tr>
          ),
          th: ({ children }) => (
            <th className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3.5 py-2.5 text-[var(--ink)] align-top">{children}</td>
          ),
          pre: ({ children }) => (
            <pre className="overflow-x-auto bg-ivory text-ink p-3 rounded-xl text-xs">{children}</pre>
          ),
          code: ({ children, className }) => {
            const isInline = !className;
            return isInline ? (
              <code className="bg-[var(--ivory)] border border-[var(--border-hairline)] text-[var(--oxblood)] text-xs px-1.5 py-0.5 rounded-[2px] font-mono">
                {children}
              </code>
            ) : (
              <code className={className}>{children}</code>
            );
          },
          hr: () => <hr className="my-4 border-[var(--border-hairline)]" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default function LexAIPage() {
  return (
    <Suspense fallback={<main className="p-8 text-ink-muted" role="status">Memuat Lex AI…</main>}>
      <LexAIEntry />
    </Suspense>
  );
}

function LexAIEntry() {
  const sampleId = useSearchParams().get('contoh');
  const sample = LEX_SAMPLE_QUESTIONS.find((item) => item.id === sampleId);
  const [account, setAccount] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    try {
      const { data: { subscription } } = createClient().auth.onAuthStateChange((_event, session) => {
        setAccount(session?.user.id ?? null);
      });
      return () => subscription.unsubscribe();
    } catch {
      const timer = setTimeout(() => setAccount(null), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <LexAIWorkspace
      key={`${account ?? (account === null ? 'guest' : 'loading')}:${sample?.id ?? ''}`}
      account={account}
      initialPrompt={sample?.question ?? ''}
    />
  );
}

type UnsavedTurn = { id: string; title: string; messages: Message[] };

function LexAIWorkspace({ initialPrompt, account }: {
  initialPrompt: string;
  account: string | null | undefined;
}) {
  const { lang } = useLanguage();
  const t = copy[lang] ?? copy.id;
  const id = lang === 'id';
  const [threads, setThreads] = useState<LexThread[]>([]);
  const [remoteThreads, setRemoteThreads] = useState<LexThread[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);
  const [history, setHistory] = useState<'loading' | 'ready' | 'error' | 'unavailable'>('loading');
  const [storage, setStorage] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [syncUnavailable, setSyncUnavailable] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [historyRevision, setHistoryRevision] = useState(0);
  const [query, setQuery] = useState('');
  const [input, setInput] = useState(initialPrompt);
  const [messages, setMessages] = useState<Message[]>([]);
  const [streaming, setStreaming] = useState('');
  const [busy, setBusy] = useState(false);
  const [jump, setJump] = useState(false);
  const [desktopSidebar, setDesktopSidebar] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<LexThread | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [allExamples, setAllExamples] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const deletion = useRef<HTMLDialogElement>(null);
  const follow = useRef(true);
  const request = useRef<AbortController | null>(null);
  const openingToken = useRef(0);
  const historyToken = useRef(0);
  const [pending] = useState(() => new LexSaveQueue<UnsavedTurn>());
  const synchronizedThreads = useRef(new Set<string>());
  const deleted = useRef(new Set<string>());
  const streamedText = useRef('');
  const authReady = account !== undefined;

  const keyword = query.trim();
  const keyLower = keyword.toLocaleLowerCase(lang);
  const activeThread = threads.find((thread) => thread.id === active) ??
    remoteThreads.find((thread) => thread.id === active);
  const sidebarThreads = Array.from(new Map(
    [...remoteThreads, ...threads].map((thread) => [thread.id, thread]),
  ).values()).filter((thread) => thread.title.toLocaleLowerCase(lang).includes(keyLower))
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  useEffect(() => {
    if (!account) return;
    const controller = { current: true };
    const timer = setTimeout(async () => {
      historyToken.current++;
      setHistory('loading');
      setLoadingMore(false);
      try {
        const result = await listLexThreads(account, keyword);
        if (!controller.current) return;
        setRemoteThreads(result.filter((thread) => !deleted.current.has(thread.id)));
        setHasMore(result.length === HISTORY_PAGE_SIZE);
        setHistory('ready');
      } catch (error) {
        if (controller.current) setHistory(isLexSchemaUnavailable(error) ? 'unavailable' : 'error');
      }
    }, keyword ? 220 : 0);
    return () => {
      controller.current = false;
      historyToken.current++;
      clearTimeout(timer);
    };
  }, [account, keyword, historyRevision]);

  useEffect(() => () => {
    request.current?.abort();
    openingToken.current++;
    historyToken.current++;
  }, []);

  useEffect(() => {
    if (!account || (storage !== 'saving' && storage !== 'error')) return;
    const warnIfUnsaved = (event: BeforeUnloadEvent) => {
      if (!pending.size) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warnIfUnsaved);
    return () => window.removeEventListener('beforeunload', warnIfUnsaved);
  }, [account, pending, storage]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeDrawerOnDesktop = () => {
      if (desktop.matches) setDrawerOpen(false);
    };
    desktop.addEventListener('change', closeDrawerOnDesktop);
    return () => desktop.removeEventListener('change', closeDrawerOnDesktop);
  }, []);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    if (!messages.length && !streaming) el.scrollTo({ top: 0, behavior: 'instant' });
    else if (follow.current) el.scrollTo({ top: el.scrollHeight, behavior: 'instant' });
  }, [messages, streaming]);

  useEffect(() => {
    const el = composer.current;
    if (!el) return;
    el.style.height = '0px';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [input]);

  useEffect(() => {
    const el = drawer.current;
    if (!el) return;
    if (drawerOpen && !el.open) el.showModal();
    else if (!drawerOpen && el.open) el.close();
  }, [drawerOpen]);

  useEffect(() => {
    const el = deletion.current;
    if (!el) return;
    if (deleteTarget && !el.open) el.showModal();
    else if (!deleteTarget && el.open) el.close();
  }, [deleteTarget]);

  const flushHistory = useCallback(async () => {
    if (!account || !pending.size) return;
    setStorage('saving');
    setSyncUnavailable(false);
    try {
      await pending.flush(async (change) => {
        if (!synchronizedThreads.current.has(change.id)) {
          await createLexThread(account, change.id, change.title);
          synchronizedThreads.current.add(change.id);
        }
        await appendLexMessages(account, change.id, change.messages);
      });
      setStorage(pending.size ? 'saving' : 'saved');
    } catch (error) {
      setSyncUnavailable(isLexSchemaUnavailable(error));
      setStorage('error');
    }
  }, [account, pending]);

  useEffect(() => {
    const resume = () => { void flushHistory(); };
    window.addEventListener('online', resume);
    return () => window.removeEventListener('online', resume);
  }, [flushHistory]);

  function remember(threadId: string, next: Message[], save?: Message) {
    const title = Array.from(next[0]?.content.replace(/\s+/g, ' ').trim() ?? '').slice(0, 85).join('');
    if (!title) return;
    const date = next[next.length - 1].timestamp;
    setThreads((old) => [
      { id: threadId, title, date, messages: next },
      ...old.filter((thread) => thread.id !== threadId),
    ]);
    if (account && save && !save.isError) {
      pending.push({ id: threadId, title, messages: [save] });
      void flushHistory();
    }
  }

  async function moreHistory() {
    if (!account || loadingMore) return;
    const token = historyToken.current;
    const last = remoteThreads.at(-1);
    setLoadingMore(true);
    try {
      const page = await listLexThreads(account, keyword, last);
      if (token !== historyToken.current) return;
      setHasMore(page.length === HISTORY_PAGE_SIZE);
      setRemoteThreads((old) => [...old, ...page]);
    } catch {
      if (token === historyToken.current) toast.error(id ? 'Riwayat gagal dimuat.' : 'Could not load history.');
    } finally {
      if (token === historyToken.current) setLoadingMore(false);
    }
  }

  function stopGeneration() {
    const controller = request.current;
    if (!controller) return;
    controller.abort();
    request.current = null;
    const text = streamedText.current;
    streamedText.current = '';
    setStreaming('');
    setBusy(false);
    if (active && text.trim()) {
      const partial: Message = { id: crypto.randomUUID(), content: text, role: 'assistant', partial: true, timestamp: new Date() };
      const next = [...messages, partial];
      setMessages(next);
      remember(active, next, partial);
    }
  }

  function newChat() {
    if (request.current) stopGeneration();
    openingToken.current++;
    setActive(null);
    setOpening(false);
    setMessages([]);
    setInput('');
    setJump(false);
    setAllExamples(false);
    follow.current = true;
    setDrawerOpen(false);
  }

  async function openThread(thread: LexThread) {
    if (thread.id === active && !opening) {
      setDrawerOpen(false);
      return;
    }
    if (request.current) stopGeneration();
    const token = ++openingToken.current;
    setDrawerOpen(false);
    setOpening(true);
    try {
      // Keep in-memory messages if there is an unsynced turn. Otherwise load the current cloud copy.
      const unsaved = pending.some((item) => item.id === thread.id);
      const next = account && !unsaved ? await readLexThread(account, thread.id) : (thread.messages ?? []);
      if (token !== openingToken.current) return;
      if (account && !unsaved) synchronizedThreads.current.add(thread.id);
      setActive(thread.id);
      setMessages(next);
      setInput('');
      setJump(false);
      follow.current = true;
    } catch {
      if (token === openingToken.current) toast.error(id ? 'Percakapan gagal dibuka.' : 'Could not open conversation.');
    } finally {
      if (token === openingToken.current) setOpening(false);
    }
  }

  async function deleteChat() {
    const thread = deleteTarget;
    if (!thread || deleting) return;
    setDeleting(true);
    try {
      if (pending.some((entry) => entry.id === thread.id)) {
        await flushHistory();
        if (pending.some((entry) => entry.id === thread.id)) throw new Error('Pending writes');
      }
      if (account) await removeLexThread(account, thread.id);
      deleted.current.add(thread.id);
      synchronizedThreads.current.delete(thread.id);
      setThreads((old) => old.filter((item) => item.id !== thread.id));
      setRemoteThreads((old) => old.filter((item) => item.id !== thread.id));
      if (active === thread.id) newChat();
      setDeleteTarget(null);
      if (account) setHistoryRevision((old) => old + 1);
    } catch {
      toast.error(id ? 'Percakapan belum terhapus. Coba lagi setelah sinkronisasi selesai.' : 'Conversation was not deleted. Try again after syncing.');
    } finally {
      setDeleting(false);
    }
  }

  async function generate(threadId: string, next: Message[]) {
    const controller = new AbortController();
    request.current = controller;
    streamedText.current = '';
    follow.current = true;
    setJump(false);
    setBusy(true);
    try {
      const response = await fetch('/api/lex-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next.filter((message) => !message.isError && !message.partial).slice(-24)
            .map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) throw new Error('AI unavailable');
      const text = await readLexStream(response.body, (value) => {
        if (request.current !== controller || controller.signal.aborted) return;
        streamedText.current = value;
        setStreaming(value);
      });
      if (request.current !== controller || controller.signal.aborted) return;
      if (!text.trim()) throw new Error('Empty AI response');
      const answer: Message = { id: crypto.randomUUID(), content: text, role: 'assistant', timestamp: new Date() };
      const complete = [...next, answer];
      setMessages(complete);
      remember(threadId, complete, answer);
    } catch {
      if (request.current !== controller || controller.signal.aborted) return;
      const partial = streamedText.current;
      const prior = partial.trim() ? [...next, {
        id: crypto.randomUUID(), content: partial, role: 'assistant' as const, partial: true, timestamp: new Date(),
      }] : next;
      if (prior !== next) remember(threadId, prior, prior[prior.length - 1]);
      setMessages([...prior, {
        id: crypto.randomUUID(), role: 'assistant', content: t.errorMsg, timestamp: new Date(), isError: true,
      }]);
    } finally {
      if (request.current === controller) {
        request.current = null;
        streamedText.current = '';
        setStreaming('');
        setBusy(false);
      }
    }
  }

  function send() {
    const content = input.trim();
    if (!authReady || opening || !content || content.length > MAX_QUESTION_LENGTH || request.current) return;
    const threadId = active ?? crypto.randomUUID();
    const message: Message = { id: crypto.randomUUID(), role: 'user', content, timestamp: new Date() };
    const next = [...messages.filter((item) => !item.isError), message];
    setActive(threadId);
    setMessages(next);
    setInput('');
    remember(threadId, next, message);
    void generate(threadId, next);
  }

  function retry() {
    if (!active || opening || request.current) return;
    const next = messages.filter((message) => !message.isError);
    setMessages(next);
    void generate(active, next);
  }

  async function copyAnswer(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t.copied);
    } catch {
      toast.error(id ? 'Tidak bisa menyalin jawaban.' : 'Could not copy response.');
    }
  }

  const sidebarContent = (
    <div className="lex-rail flex min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between px-5 py-5">
        <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-semibold text-oxblood" aria-label="Ruang Hukum">
          <span className="lex-mark"><Scale size={17} /></span>
          Ruang Hukum
        </Link>
      </div>
      <div className="px-3.5 pb-4 space-y-2">
        <button type="button" onClick={newChat} className="lex-new w-full"><Plus size={17} />{t.newChat}</button>
        <label className="lex-search">
          <Search size={15} aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={id ? 'Cari percakapan' : 'Search conversations'} aria-label={id ? 'Cari percakapan' : 'Search conversations'} />
        </label>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 pb-4">
        <h2 className="px-2 mb-2 text-xs font-semibold text-ink-muted">{id ? 'Riwayat percakapan' : 'Conversation history'}</h2>
        {account && history === 'loading' && <p className="lex-rail-note" role="status">{id ? 'Memuat riwayat…' : 'Loading history…'}</p>}
        {account && (history === 'error' || history === 'unavailable') && (
          <div className="lex-rail-note" role="status">
            {history === 'unavailable'
              ? (id ? 'Penyimpanan akun belum aktif di server.' : 'Account storage has not been enabled on the server.')
              : (id ? 'Riwayat tersimpan belum bisa dimuat.' : 'Saved history could not be loaded.')}
            <button type="button" className="lex-text-action" onClick={() => setHistoryRevision((n) => n + 1)}>{t.retry}</button>
          </div>
        )}
        {sidebarThreads.length === 0 && (!account || history === 'ready') && (
          <p className="lex-rail-note">{keyword ? (id ? 'Tidak ada percakapan yang cocok.' : 'No matching conversations.') : t.noHistory}</p>
        )}
        <ul className="space-y-0.5">
          {sidebarThreads.map((thread) => (
            <li key={thread.id} className="lex-thread" data-current={active === thread.id}>
              <button type="button" onClick={() => void openThread(thread)} aria-current={active === thread.id ? 'true' : undefined} title={thread.title} className="lex-thread-title">
                <MessageSquare size={15} className="shrink-0" aria-hidden="true" />
                <span className="truncate">{thread.title}</span>
              </button>
              <button type="button" className="lex-icon lex-delete" disabled={busy || opening} aria-label={`${id ? 'Hapus' : 'Delete'}: ${thread.title}`} onClick={() => {
                setDrawerOpen(false);
                setDeleteTarget(thread);
              }}><Trash2 size={15} /></button>
            </li>
          ))}
        </ul>
        {account && hasMore && history === 'ready' && <button type="button" disabled={loadingMore} className="lex-text-action px-2" onClick={() => void moreHistory()}>{loadingMore ? '…' : id ? 'Muat lainnya' : 'Load more'}</button>}
      </div>
      <div className="border-t border-[var(--border-hairline)] p-4 text-xs leading-relaxed text-ink-muted">
        {account ? (id ? 'Riwayat disimpan di akun ini.' : 'History is saved to this account.')
          : <><Link href="/login" className="font-semibold text-burgundy underline underline-offset-4">{id ? 'Masuk' : 'Sign in'}</Link>{id ? ' untuk menyimpan percakapan.' : ' to save conversations.'}</>}
      </div>
    </div>
  );

  const welcome = !opening && messages.length === 0 && !busy;
  const promoted = ['Syarat Sah Kontrak', 'KUHP Baru 2026', 'PKWT vs PKWTT'];
  const examples = allExamples ? suggestedPrompts : suggestedPrompts.filter((prompt) => promoted.includes(prompt.label));

  return (
    <div className="lex-shell">
      {desktopSidebar && <aside id="lex-desktop-sidebar" className="hidden lg:flex w-[17rem] shrink-0 flex-col lex-rail-enter" aria-label={id ? 'Riwayat' : 'History'}>
        {sidebarContent}
      </aside>}
      <dialog ref={drawer} className="lex-drawer lg:hidden" aria-label={id ? 'Riwayat percakapan' : 'Conversation history'} onCancel={() => setDrawerOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setDrawerOpen(false); }}>
        {drawerOpen && <>
          {sidebarContent}
          <button type="button" className="lex-icon absolute right-2.5 top-4" onClick={() => setDrawerOpen(false)} aria-label={id ? 'Tutup riwayat' : 'Close history'}><X size={18} /></button>
        </>}
      </dialog>
      <main className={`lex-main ${welcome ? 'lex-welcome' : ''}`}>
        <header className="lex-bar">
          <div className="flex min-w-0 items-center gap-2">
            <button className="lex-icon lex-mobile" type="button" onClick={() => setDrawerOpen(true)} aria-label={id ? 'Buka riwayat' : 'Open history'} aria-expanded={drawerOpen}><PanelLeft size={19} /></button>
            <button className="lex-icon lex-desktop" type="button" onClick={() => setDesktopSidebar((open) => !open)}
              aria-label={desktopSidebar ? (id ? 'Sembunyikan riwayat' : 'Hide history') : (id ? 'Buka riwayat desktop' : 'Open desktop history')}
              aria-expanded={desktopSidebar} aria-controls={desktopSidebar ? 'lex-desktop-sidebar' : undefined}><PanelLeft size={18} /></button>
            <span className="lex-product">Lex AI</span>
            {activeThread && <><span aria-hidden="true" className="text-[var(--border-hairline)]">/</span><span className="truncate text-xs text-ink-muted">{activeThread.title}</span></>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {account && storage === 'saved' && <span className="lex-saved" role="status"><CircleCheck size={14} aria-hidden="true" />{id ? 'Tersimpan' : 'Saved'}</span>}
            <Link href="/materials" className="lex-top-link">{id ? 'Materi' : 'Library'} <ArrowUpRight size={14} /></Link>
            <button type="button" className="lex-icon lex-mobile" onClick={newChat} aria-label={t.newChat}><SquarePen size={18} /></button>
            {!desktopSidebar && <button type="button" className="lex-icon lex-desktop" onClick={newChat} aria-label={t.newChat}><SquarePen size={18} /></button>}
            <Link href={account ? '/dashboard' : '/login'} className="lex-top-link hidden sm:inline-flex">{account ? (id ? 'Dasbor' : 'Dashboard') : id ? 'Masuk' : 'Sign in'}</Link>
          </div>
        </header>

        <div className="lex-scroll" ref={viewport} tabIndex={0} role="region" aria-label={id ? 'Percakapan Lex AI' : 'Lex AI conversation'} onScroll={() => {
          const el = viewport.current;
          if (!el) return;
          follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 112;
          setJump(!follow.current && messages.length > 0);
        }}>
          {opening && <p className="lex-loading" role="status">{id ? 'Membuka percakapan…' : 'Opening conversation…'}</p>}
          {welcome && (
            <div className="lex-intro lex-enter">
              <span className="lex-mark lex-mark-large"><Scale size={23} /></span>
              <p className="lex-kicker">{id ? 'Asisten edukasi hukum' : 'Legal education assistant'}</p>
              <h1>{id ? 'Apa yang ingin kamu pahami?' : 'What would you like to understand?'}</h1>
              <p className="lex-intro-copy">{id ? 'Bahas konsep, istilah, atau contoh kasus hukum Indonesia.' : 'Explore Indonesian legal concepts, terminology, and example cases.'}</p>
            </div>
          )}
          {!opening && (messages.length > 0 || busy) && (
            <div className="lex-transcript">
              {messages.map((message, index) => (
                <article key={message.id} className={`lex-message lex-enter ${message.role === 'user' ? 'lex-user' : ''}`}>
                  {message.role === 'user'
                    ? <p className="lex-user-bubble">{message.content}</p>
                    : <>
                        <span className="lex-mark lex-mark-small" aria-hidden="true"><Scale size={15} /></span>
                        <div className="lex-answer">
                          <div className="lex-answer-byline">Lex AI</div>
                          {message.isError ? <p role="status" className="lex-error">{message.content}</p> : <MarkdownRenderer content={message.content} />}
                          {message.partial && <p className="lex-partial">{id ? 'Jawaban belum lengkap.' : 'Response was interrupted.'}</p>}
                          <div className="lex-message-actions">
                            {!message.isError && <button type="button" className="lex-icon" onClick={() => void copyAnswer(message.content)} aria-label={t.copy} title={t.copy}><Copy size={15} /></button>}
                            {index === messages.length - 1 && !busy && (message.isError || message.partial) && <button type="button" className="lex-text-action" onClick={retry}><RotateCcw size={14} />{t.retry}</button>}
                          </div>
                        </div>
                      </>}
                </article>
              ))}
              {!busy && messages.at(-1)?.role === 'user' && <button type="button" className="lex-text-action" onClick={retry}><RotateCcw size={14} />{id ? 'Minta jawaban' : 'Ask for a response'}</button>}
              {busy && <div className="lex-message lex-enter">
                <span className="lex-mark lex-mark-small" aria-hidden="true"><Scale size={15} /></span>
                <div className="lex-answer">
                  <div className="lex-answer-byline">Lex AI</div>
                  {streaming ? <MarkdownRenderer content={streaming} /> : <p className="lex-thinking" role="status">{id ? 'Menyiapkan jawaban…' : 'Preparing a response…'}</p>}
                </div>
              </div>}
            </div>
          )}
        </div>

        <div className="lex-compose-wrap">
          {jump && !opening && <button type="button" className="lex-jump" onClick={() => {
            follow.current = true;
            setJump(false);
            const el = viewport.current;
            el?.scrollTo({ top: el.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
          }}><ArrowDown size={16} /><span className="sr-only">{t.jumpToLatest}</span></button>}
          <form className="lex-compose" onSubmit={(event) => { event.preventDefault(); send(); }}>
            <label htmlFor="lex-prompt" className="sr-only">{t.placeholder}</label>
            <textarea id="lex-prompt" ref={composer} value={input} rows={1} onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  send();
                }
              }}
              placeholder={id ? 'Tulis pertanyaan untuk Lex AI…' : 'Ask Lex AI a question…'}
              maxLength={MAX_QUESTION_LENGTH} disabled={!authReady || opening} />
            {busy
              ? <button type="button" className="lex-submit" onClick={stopGeneration} aria-label={t.stop} title={t.stop}><Square size={15} fill="currentColor" /></button>
              : <button type="submit" className="lex-submit" disabled={!authReady || opening || !input.trim()} aria-label={t.send} title={t.send}><ArrowUp size={20} /></button>}
          </form>

          {welcome && <div className="lex-examples" aria-label={id ? 'Contoh pertanyaan' : 'Example questions'}>
            {examples.map((prompt) => <button key={prompt.label} type="button" className="lex-chip" onClick={() => {
              setInput(prompt.prompt);
              composer.current?.focus();
            }}><prompt.icon size={14} aria-hidden="true" />{prompt.label}</button>)}
            <button type="button" aria-expanded={allExamples} className="lex-chip" onClick={() => setAllExamples(!allExamples)}>{allExamples ? (id ? 'Ringkas' : 'Show fewer') : (id ? 'Topik lain' : 'More topics')}</button>
          </div>}

          {storage === 'error' && <p className="lex-save-state" role="status">
            <CloudOff size={15} aria-hidden="true" />
            {syncUnavailable
              ? (id ? 'Penyimpanan akun belum aktif. Chat ini hanya ada di tab ini.' : 'Account storage is not active. This chat only exists in this tab.')
              : (id ? 'Belum tersimpan. Percakapan masih ada di tab ini.' : 'Not saved yet. This tab still has your conversation.')}
            <button type="button" className="lex-text-action" onClick={() => void flushHistory()}>{t.retry}</button>
          </p>}
          {storage === 'saving' && <p className="lex-save-state" role="status">{id ? 'Menyimpan ke akun…' : 'Saving to your account…'}</p>}
        </div>
        <p className="lex-disclaimer">{id ? 'Untuk belajar, bukan nasihat hukum. Periksa rujukan dan hindari membagikan data sensitif.' : 'For learning, not legal advice. Verify references and avoid sharing sensitive information.'}
          {account === null && <span> {id ? 'Chat tamu tidak disimpan.' : 'Guest chats aren’t saved.'}</span>}
          {' '}<Link href="/privacy" className="lex-privacy-link">{id ? 'Privasi' : 'Privacy'}</Link>
        </p>
      </main>

      <dialog ref={deletion} className="lex-confirm" onCancel={(event) => {
        if (deleting) event.preventDefault();
        else setDeleteTarget(null);
      }} aria-labelledby="lex-delete-title">
        {deleteTarget && <>
          <h2 id="lex-delete-title">{id ? 'Hapus percakapan?' : 'Delete conversation?'}</h2>
          <p>{deleteTarget.title}</p>
          <p>{id ? 'Pesan di percakapan ini ikut terhapus dan tidak bisa dipulihkan.' : 'The messages in this conversation will be permanently deleted.'}</p>
          <div className="flex justify-end gap-2 mt-5">
            <button type="button" className="lex-chip" disabled={deleting} onClick={() => setDeleteTarget(null)}>{id ? 'Batal' : 'Cancel'}</button>
            <button type="button" className="lex-new" disabled={deleting} onClick={() => void deleteChat()}>{deleting ? '…' : id ? 'Hapus' : 'Delete'}</button>
          </div>
        </>}
      </dialog>
    </div>
  );
}
