export function safeNext(value: unknown): string {
  if (typeof value!=='string'||!value.startsWith('/')||value.startsWith('//')||/[\\\x00-\x1f]/.test(value)) return '/dashboard';
  try {
    const url=new URL(value,'https://local.invalid');
    return url.origin==='https://local.invalid' && !url.pathname.startsWith('/auth') && !['/login','/register'].includes(url.pathname) ? url.pathname+url.search+url.hash : '/dashboard';
  } catch { return '/dashboard'; }
}
