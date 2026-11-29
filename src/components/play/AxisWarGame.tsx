"use client";

import { useEffect, useState } from "react";
import { TaleCardView } from "@/components/cards/TaleCard";
import { GameShell } from "@/components/play/GameShell";
import { ORIENTATIONS, edgeValue, type Orientation } from "@/lib/deck";
import {
  axisAdvanceTutorial,
  axisKeeper,
  axisPlay,
  createAxisWar,
  legalAxisPlays,
  type AxisState,
} from "@/lib/games/axiswar";

export function AxisWarGame() {
  const [state, setState] = useState<AxisState | null>(null);
  const [orientation, setOrientation] = useState<Orientation>(0);
  const [pendingId, setPendingId] = useState<string | null>(null);

  useEffect(() => setState(createAxisWar()), []);

  useEffect(() => {
    if (!state || state.phase !== "playing" || state.turn !== "keeper") return;
    const t = setTimeout(() => setState((s) => (s ? axisKeeper(s) : s)), 700);
    return () => clearTimeout(t);
  }, [state?.turn, state?.phase, state?.tricksYou, state?.tricksKeeper, state?.you.length]);

  if (!state) return null;
  const legal = legalAxisPlays(state, state.you);

  function commit(cardId: string, orient: Orientation) {
    setState((s) => (s ? axisPlay(s, cardId, orient) : s));
    setPendingId(null);
  }

  return (
    <GameShell
      title="Axis War"
      audience="Competitors · Focus"
      message={state.message}
      status={`Tricks You ${state.tricksYou} · Keeper ${state.tricksKeeper}${state.ledOrientation != null ? ` · Axis ${state.ledOrientation}°` : ""}`}
      onRestart={() => setState(createAxisWar())}
      actions={
        state.phase === "tutorial" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(axisAdvanceTutorial(state))}>
            {state.tutorialStep >= 2 ? "Begin" : "Next"}
          </button>
        ) : state.phase === "won" || state.phase === "lost" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(createAxisWar())}>
            Play again
          </button>
        ) : state.phase === "playing" && state.turn === "you" && state.trick.length === 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs whisper">Lead axis:</span>
            {ORIENTATIONS.map((o) => (
              <button
                key={o}
                type="button"
                className={`rounded-full px-3 py-1.5 text-sm ${orientation === o ? "btn-ember" : "btn-ghost"}`}
                onClick={() => setOrientation(o)}
              >
                {o}°
              </button>
            ))}
          </div>
        ) : null
      }
    >
      <div className="flex flex-col items-center gap-8">
        <div>
          <p className="mb-2 text-center text-xs whisper">Keeper · {state.keeper.length} left</p>
          <div className="flex justify-center -space-x-8">
            {state.keeper.map((c) => (
              <TaleCardView key={c.id} card={c} face="back" size="sm" />
            ))}
          </div>
        </div>

        <div className="min-h-[160px]">
          <p className="mb-2 text-center text-xs whisper">Trick</p>
          <div className="flex flex-wrap justify-center gap-3">
            {state.trick.map((p) => (
              <div key={p.card.id + p.owner} className="text-center">
                <TaleCardView card={p.card} face="front" orientation={p.orientation} size="md" />
                <p className="mt-1 text-xs whisper">
                  {p.owner} · edge {edgeValue(p.card, state.ledOrientation ?? p.orientation)}
                </p>
              </div>
            ))}
            {state.trick.length === 0 && <p className="text-sm whisper">No marks in the axis yet.</p>}
          </div>
        </div>

        <div className="w-full">
          <p className="mb-2 text-center text-xs whisper">Your hand</p>
          <div className="flex flex-wrap justify-center gap-2">
            {state.you.map((c) => {
              const ok = legal.some((l) => l.id === c.id);
              return (
                <TaleCardView
                  key={c.id}
                  card={c}
                  face="front"
                  size="sm"
                  orientation={pendingId === c.id ? orientation : 0}
                  dimmed={state.turn === "you" && !ok}
                  selected={pendingId === c.id}
                  onClick={
                    state.phase === "playing" && state.turn === "you" && ok
                      ? () => {
                          if (state.trick.length === 0) {
                            commit(c.id, orientation);
                          } else {
                            commit(c.id, state.ledOrientation ?? 0);
                          }
                        }
                      : undefined
                  }
                />
              );
            })}
          </div>
        </div>
      </div>
    </GameShell>
  );
}
