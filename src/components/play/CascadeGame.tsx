"use client";

import { useEffect, useState } from "react";
import { TaleCardView } from "@/components/cards/TaleCard";
import { GameShell } from "@/components/play/GameShell";
import { HOUSE_LIST, type HouseId } from "@/lib/deck";
import {
  canPlay,
  cascadeAdvanceTutorial,
  cascadeDraw,
  cascadeKeeper,
  cascadePlay,
  createCascade,
  type CascadeState,
} from "@/lib/games/cascade";

export function CascadeGame() {
  const [state, setState] = useState<CascadeState | null>(null);
  const [pickHouse, setPickHouse] = useState(false);
  const [pendingWild, setPendingWild] = useState<string | null>(null);

  useEffect(() => setState(createCascade()), []);

  useEffect(() => {
    if (!state || state.phase !== "playing" || state.turn !== "keeper") return;
    const t = setTimeout(() => setState((s) => (s ? cascadeKeeper(s) : s)), 650);
    return () => clearTimeout(t);
  }, [state?.turn, state?.phase, state?.discard.length]);

  if (!state) return null;
  const top = state.discard[state.discard.length - 1];

  function tryPlay(cardId: string) {
    if (!state) return;
    const card = state.you.find((c) => c.id === cardId);
    if (!card) return;
    if (card.sigil === "ashveil" || card.rank === 0) {
      setPendingWild(cardId);
      setPickHouse(true);
      return;
    }
    setState(cascadePlay(state, cardId));
  }

  return (
    <GameShell
      title="Cascade"
      audience="Family · Joy"
      message={state.message}
      status={`You ${state.you.length} · Keeper ${state.keeper.length} · ${state.currentHouse}/${state.currentRank}`}
      onRestart={() => {
        setPickHouse(false);
        setPendingWild(null);
        setState(createCascade());
      }}
      actions={
        state.phase === "tutorial" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(cascadeAdvanceTutorial(state))}>
            {state.tutorialStep >= 2 ? "Begin" : "Next"}
          </button>
        ) : state.phase === "playing" && state.turn === "you" ? (
          <button type="button" className="btn-ghost px-5 py-2.5 text-sm" onClick={() => setState(cascadeDraw(state))}>
            Draw{state.pendingDraw > 0 ? ` (${state.pendingDraw})` : ""}
          </button>
        ) : state.phase === "won" || state.phase === "lost" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(createCascade())}>
            Play again
          </button>
        ) : null
      }
    >
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-end gap-6">
          <div className="text-center">
            <p className="mb-2 text-xs whisper">Keeper · {state.keeper.length}</p>
            <div className="flex -space-x-10">
              {state.keeper.slice(0, 4).map((c) => (
                <TaleCardView key={c.id} card={c} face="back" size="sm" />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="mb-2 text-xs whisper">Cascade</p>
          {top && <TaleCardView card={top} face="front" size="md" />}
        </div>

        <div className="w-full">
          <p className="mb-2 text-center text-xs whisper">Your hand</p>
          <div className="flex flex-wrap justify-center gap-2">
            {state.you.map((c) => (
              <TaleCardView
                key={c.id}
                card={c}
                face="front"
                size="sm"
                dimmed={state.turn === "you" && state.phase === "playing" ? !canPlay(c, state) : false}
                onClick={
                  state.phase === "playing" && state.turn === "you" && canPlay(c, state)
                    ? () => tryPlay(c.id)
                    : undefined
                }
              />
            ))}
          </div>
        </div>

        {pickHouse && pendingWild && (
          <div className="grain-panel flex flex-wrap justify-center gap-2 p-4">
            <p className="w-full text-center text-sm">Choose a House for Ashveil</p>
            {HOUSE_LIST.map((h) => (
              <button
                key={h.id}
                type="button"
                className="rounded-full px-3 py-1.5 text-sm text-white"
                style={{ background: h.color }}
                onClick={() => {
                  setState(cascadePlay(state, pendingWild, h.id as HouseId));
                  setPickHouse(false);
                  setPendingWild(null);
                }}
              >
                {h.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </GameShell>
  );
}
