'use client';

import { useState } from 'react';
import { SUBSCRIBE } from '@/data/blog';

type State = { kind: 'idle' | 'sending' | 'ok' | 'error'; message: string };

/**
 * Email sign-up for new articles. A plain form that works with no script
 * (it posts to Tyashin's sign-up address, which answers with its own page);
 * with script the answer shows in place. The address is added only after the
 * reader opens the link in the confirmation email.
 */
export function BlogSubscribe({ source, id }: { source: 'blog-index' | 'blog-end'; id: string }) {
  const [state, setState] = useState<State>({ kind: 'idle', message: '' });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body: Record<string, string> = {};
    new FormData(form).forEach((v, k) => {
      if (typeof v === 'string') body[k] = v;
    });
    setState({ kind: 'sending', message: 'Sending...' });
    try {
      const res = await fetch(SUBSCRIBE.action, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      const ok = res.ok && data?.success === true;
      setState({ kind: ok ? 'ok' : 'error', message: data?.message || 'Something went wrong. Please try again.' });
      if (ok) form.reset();
    } catch {
      setState({ kind: 'error', message: 'Something went wrong. Please try again.' });
    }
  }

  return (
    <form method="post" action={SUBSCRIBE.action} onSubmit={onSubmit} className="max-w-xl">
      <input type="hidden" name="source" value={source} />
      {/* Left empty by people; bots fill it and are ignored. */}
      <div className="blog-hp" aria-hidden="true">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label htmlFor={`${id}-email`} className="block text-sm font-medium">
        Email address
      </label>
      <div className="mt-1.5 flex flex-wrap gap-3">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@example.com"
          className="border-border bg-background focus:border-primary min-w-0 flex-1 basis-56 rounded-md border px-3 py-2.5 outline-none"
        />
        <button type="submit" className="btn btn-primary" disabled={state.kind === 'sending'}>
          {SUBSCRIBE.button}
        </button>
      </div>
      <p className="text-muted mt-3 text-sm leading-relaxed">{SUBSCRIBE.consent}</p>
      <p role="status" aria-live="polite" className={`mt-2 text-sm font-medium ${state.kind === 'error' ? 'text-accent' : ''}`}>
        {state.message}
      </p>
    </form>
  );
}
