"use client";

import { useEffect, useState } from "react";
import { TaleCardView } from "@/components/cards/TaleCard";
import { GameShell } from "@/components/play/GameShell";
import {
  createVeilstake,
  veilAdvanceTutorial,
  veilBet,
  veilNextRound,
  type VeilstakeState,
} from "@/lib/games/veilstake";

export function VeilstakeGame() {
  const [state, setState] = useState<VeilstakeState | null>(null);

  useEffect(() => setState(createVeilstake()), []);
  if (!state) return null;

  const showFaces = state.phase === "reveal" || state.phase === "won" || state.phase === "lost";
  const matchOver = state.phase === "won" || state.phase === "lost";

  return (
    <GameShell
      title="Veilstake"
      audience="Friends · Tension"
      message={state.message}
      status={`Round ${state.round}/3 · You ${state.chipsYou} chips · Keeper ${state.chipsKeeper}`}
      onRestart={() => setState(createVeilstake())}
      actions={
        state.phase === "tutorial" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(veilAdvanceTutorial(state))}>
            {state.tutorialStep >= 2 ? "Deal the veils" : "Next"}
          </button>
        ) : state.phase === "bet" ? (
          <>
            <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(veilBet(state, "high"))}>
              Bet higher
            </button>
            <button type="button" className="btn-ghost px-5 py-2.5 text-sm" onClick={() => setState(veilBet(state, "low"))}>
              Bet lower
            </button>
          </>
        ) : state.phase === "reveal" ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(veilNextRound(state))}>
            {state.round >= 3 ? "See final tally" : "Next round"}
          </button>
        ) : matchOver ? (
          <button type="button" className="btn-ember px-5 py-2.5 text-sm" onClick={() => setState(createVeilstake())}>
            Play again
          </button>
        ) : null
      }
    >
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-3 text-center text-xs whisper">Keeper&apos;s veils</p>
          <div className="flex flex-wrap justify-center gap-2">
            {state.keeper.map((c) => (
              <TaleCardView key={c.id} card={c} face={showFaces ? "front" : "back"} size="md" />
            ))}
          </div>
          {showFaces && (
            <p className="mt-3 text-center text-sm">
              Total {state.keeperScore}
              {state.keeperBet ? ` · bet ${state.keeperBet}` : ""}
            </p>
          )}
        </div>
        <div>
          <p className="mb-3 text-center text-xs whisper">Your veils</p>
          <div className="flex flex-wrap justify-center gap-2">
            {state.you.map((c) => (
              <TaleCardView key={c.id} card={c} face={showFaces ? "front" : "back"} size="md" />
            ))}
          </div>
          {showFaces && (
            <p className="mt-3 text-center text-sm">
              Total {state.yourScore}
              {state.yourBet ? ` · bet ${state.yourBet}` : ""}
            </p>
          )}
          {!showFaces && state.phase === "bet" && (
            <p className="mt-3 text-center text-xs whisper">
              Read Rising / Falling and the family colours — then trust your gut.
            </p>
          )}
        </div>
      </div>
    </GameShell>
  );
}
