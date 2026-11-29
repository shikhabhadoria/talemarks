"use client";

import { useEffect, useState } from "react";
import { TaleCardView } from "@/components/cards/TaleCard";
import { GameShell } from "@/components/play/GameShell";
import {
  createSparks,
  sparksAdvanceTutorial,
  sparksAfterKeeperMiss,
  sparksHideMiss,
  sparksKeeperMove,
  sparksSelect,
  type SparksState,
} from "@/lib/games/sparks";

export function SparksGame() {
  const [state, setState] = useState<SparksState | null>(null);

  useEffect(() => {
    setState(createSparks());
  }, []);

  useEffect(() => {
    if (!state) return;
    if (state.phase === "playing" && state.selected.length === 2 && state.turn === "keeper" && state.keeperThinking) {
      // player miss — hide then keeper
      const t = setTimeout(() => {
        setState((s) => (s ? sparksHideMiss(s) : s));
      }, 900);
      return () => clearTimeout(t);
    }
  }, [state]);

  useEffect(() => {
    if (!state?.keeperThinking || state.turn !== "keeper") return;
    const t = setTimeout(() => {
      setState((s) => {
        if (!s) return s;
        const next = sparksKeeperMove(s);
        if (next.selected.length === 2) {
          setTimeout(() => setState((cur) => (cur ? sparksAfterKeeperMiss(cur) : cur)), 900);
        }
        return next;
      });
    }, 700);
    return () => clearTimeout(t);
  }, [state?.keeperThinking, state?.turn]);

  if (!state) return null;

  return (
    <GameShell
      title="Sparks"
      audience="Kids · Wonder"
      message={state.message}
      status={`Matches ${state.matches}/${state.targetMatches} · Moves ${state.moves}`}
      onRestart={() => setState(createSparks())}
      actions={
        state.phase === "tutorial" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(sparksAdvanceTutorial(state))}>
            {state.tutorialStep >= 2 ? "Begin" : "Next"}
          </button>
        ) : state.phase === "won" || state.phase === "lost" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(createSparks())}>
            Play again
          </button>
        ) : null
      }
    >
      <div className="grid grid-cols-4 gap-3 md:gap-4">
        {state.tiles.map((tile) => (
          <div key={tile.id} className="flex justify-center">
            <TaleCardView
              card={tile.card}
              face={tile.revealed || tile.matched ? "front" : "back"}
              size="sm"
              dimmed={tile.matched}
              onClick={
                state.phase === "playing" && state.turn === "you" && !tile.matched && !tile.revealed
                  ? () => setState(sparksSelect(state, tile.id))
                  : undefined
              }
            />
          </div>
        ))}
      </div>
    </GameShell>
  );
}
