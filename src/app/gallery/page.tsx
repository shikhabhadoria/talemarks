"use client";

import { useMemo, useState } from "react";
import { DECK, HOUSE_LIST, type HouseId } from "@/lib/deck";
import { TaleCardView } from "@/components/cards/TaleCard";

export default function GalleryPage() {
  const [house, setHouse] = useState<HouseId | "all">("all");
  const [face, setFace] = useState<"front" | "back">("front");
  const [selected, setSelected] = useState(DECK[0].id);

  const cards = useMemo(
    () => (house === "all" ? DECK : DECK.filter((c) => c.house === house)),
    [house],
  );
  const active = DECK.find((c) => c.id === selected) ?? cards[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl md:text-5xl">The Deck</h1>
      <p className="mt-3 max-w-2xl whisper">
        Fifty marks. What you see here is what prints — poker-size ratio, house textures, edge values, veiled backs.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setHouse("all")}
          className={`rounded-full px-3 py-1.5 text-sm ${house === "all" ? "bg-[var(--ember)] text-white" : "btn-ghost"}`}
        >
          All
        </button>
        {HOUSE_LIST.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => setHouse(h.id)}
            className={`rounded-full px-3 py-1.5 text-sm ${house === h.id ? "text-white" : "btn-ghost"}`}
            style={house === h.id ? { background: h.color } : undefined}
          >
            {h.name}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <button type="button" className={`rounded-full px-3 py-1.5 text-sm ${face === "front" ? "btn-ember" : "btn-ghost"}`} onClick={() => setFace("front")}>
            Faces
          </button>
          <button type="button" className={`rounded-full px-3 py-1.5 text-sm ${face === "back" ? "btn-ember" : "btn-ghost"}`} onClick={() => setFace("back")}>
            Veils
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
        <div className="grain-panel flex flex-col items-center p-6">
          <TaleCardView card={active} face={face} size="lg" />
          <div className="mt-5 text-center">
            <p className="font-display text-xl">{active.title}</p>
            <p className="text-sm text-[var(--gold)]">
              {active.house} · {active.rank}
            </p>
            <p className="mt-3 text-sm whisper">&ldquo;{active.whisper}&rdquo;</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
          {cards.map((c) => (
            <TaleCardView
              key={c.id}
              card={c}
              face={face}
              size="sm"
              selected={c.id === active.id}
              onClick={() => setSelected(c.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
