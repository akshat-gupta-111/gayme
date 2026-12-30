/** What Azure Static Web Apps does to a request before the API sees it. */

/** Behind Static Web Apps `host` names an internal machine; the address the visitor used is in this header. */
export function asked(request) {
  const headers = new Headers(); for (const k of ['origin', 'authorization', 'user-agent']) { const v = request.headers.get(k); if (v) headers.set(k, v); }
  let host = request.headers.get('host') ?? ''; try { host = new URL(request.headers.get('x-ms-original-url')).host; } catch { /* not behind Static Web Apps */ }
  headers.set('host', host); return { headers, text: () => request.text() };
}

/** The proxy appends the address it saw, so only the last entry can be trusted. Azure adds a port to it. */
export function visitor(request) {
  const last = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim(); if (!last) return undefined;
  return last.replace(/^\[(.+)\](:\d+)?$/, '$1').replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, '$1');
}
