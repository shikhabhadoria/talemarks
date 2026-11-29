import Link from "next/link";
import { GAMES } from "@/lib/deck";

export const metadata = { title: "Play" };

export default function PlayIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl md:text-5xl">Play TaleMarks</h1>
      <p className="mt-3 max-w-2xl whisper">
        Each game opens with a short tutorial, then a match against a House Keeper — a rival with habits,
        not a cold machine.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {GAMES.map((g) => (
          <Link key={g.id} href={g.href} className="grain-panel block p-7 transition hover:border-[rgba(224,122,61,0.4)]">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]">
              {g.audience} · {g.emotion} · {g.time}
            </p>
            <h2 className="font-display mt-2 text-3xl">{g.name}</h2>
            <p className="mt-3 text-sm whisper">{g.blurb}</p>
            <p className="mt-5 text-sm text-[var(--ember)]">Enter table →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
