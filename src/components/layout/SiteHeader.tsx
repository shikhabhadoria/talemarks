"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/gallery", label: "The Deck" },
  { href: "/lore", label: "Lore" },
  { href: "/play", label: "Play" },
  { href: "/preorder", label: "Preorder" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const hide = pathname?.startsWith("/play/") && pathname !== "/play";

  if (hide) {
    return (
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(12,17,16,0.85)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/play" className="text-sm whisper hover:text-[var(--parchment)]">
            ← All games
          </Link>
          <Link href="/" className="font-display text-lg tracking-tight">
            TaleMarks
          </Link>
          <Link href="/preorder" className="text-sm text-[var(--ember)]">
            Preorder
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(12,17,16,0.82)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="font-display text-xl tracking-tight md:text-2xl">
          Tale<span className="text-[var(--ember)]">Marks</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                pathname === l.href || pathname?.startsWith(l.href + "/")
                  ? "text-[var(--ember)]"
                  : "whisper hover:text-[var(--parchment)]"
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/preorder" className="btn-ember px-4 py-2 text-sm">
          Reserve · ₹99
        </Link>
      </div>
    </header>
  );
}
