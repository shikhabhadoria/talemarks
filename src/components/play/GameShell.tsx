"use client";

import Link from "next/link";

export function GameShell({
  title,
  audience,
  message,
  status,
  onRestart,
  children,
  actions,
}: {
  title: string;
  audience: string;
  message: string;
  status?: string;
  onRestart: () => void;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]">{audience}</p>
          <h1 className="font-display text-3xl">{title}</h1>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onRestart} className="btn-ghost px-4 py-2 text-sm">
            Restart
          </button>
          <Link href="/play" className="btn-ghost px-4 py-2 text-sm">
            Games
          </Link>
        </div>
      </div>
      <div className="grain-panel mb-4 px-4 py-3 text-sm">
        <p>{message}</p>
        {status && <p className="mt-1 text-xs whisper">{status}</p>}
      </div>
      <div className="play-table min-h-[420px] p-4 md:p-6">{children}</div>
      {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
