import Link from "next/link";
import { HOUSE_LIST } from "@/lib/deck";

export const metadata = {
  title: "Lore",
};

export default function LorePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">The unfinished book</p>
      <h1 className="font-display mt-3 text-4xl md:text-5xl">Why a mark has a heart</h1>
      <div className="mt-8 space-y-6 text-base leading-relaxed whisper">
        <p>
          Long before rules, people passed meaning hand to hand — a stone, a leaf, a scrap of cloth that
          remembered a night. TaleMarks is that instinct, made playable.
        </p>
        <p>
          Five Houses keep humanity&apos;s unfinished stories. Each card is a <em className="text-[var(--parchment)]">mark</em> —
          a page fragment. Turn it, and another edge of the same tale faces the table. Flip it facedown,
          and strangers only see the veil: Rising or Falling, warm or cool or stone.
        </p>
        <p>
          There are no face cards to learn, no language to gatekeep. Numbers 0–9. Colour, shape, texture.
          Kids feel wonder. Families race. Friends bluff. Competitors declare an axis and fight for tricks.
        </p>
      </div>

      <div className="mt-14 space-y-6">
        {HOUSE_LIST.map((h) => (
          <article key={h.id} className="grain-panel p-6">
            <div className="mb-3 h-1.5 w-16 rounded-full" style={{ background: h.color }} />
            <h2 className="font-display text-2xl">
              House of {h.name}{" "}
              <span className="text-base text-[var(--gold)]">· {h.emotion}</span>
            </h2>
            <p className="mt-1 text-sm text-[var(--parchment)]">{h.meaning}</p>
            <p className="mt-3 text-sm whisper">{h.lore}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] whisper">
              Shape {h.shape} · Texture {h.texture} · Family {h.family}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/gallery" className="btn-ghost px-5 py-2.5 text-sm">
          See every mark
        </Link>
        <Link href="/play" className="btn-ember px-5 py-2.5 text-sm">
          Play a game
        </Link>
      </div>
    </div>
  );
}
