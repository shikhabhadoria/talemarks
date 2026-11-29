import { DECK, HOUSES, shuffle, type TaleCard } from "@/lib/deck";

export type SparksPhase = "tutorial" | "playing" | "won" | "lost";

export interface SparksTile {
  id: string;
  card: TaleCard;
  revealed: boolean;
  matched: boolean;
}

export interface SparksState {
  phase: SparksPhase;
  tutorialStep: number;
  tiles: SparksTile[];
  selected: string[];
  moves: number;
  matches: number;
  targetMatches: number;
  message: string;
  keeperThinking: boolean;
  turn: "you" | "keeper";
}

const TUTORIAL = [
  "Welcome to Sparks. Two marks match when they share a House — the same colour, shape, and feeling.",
  "Tap a facedown mark to lift its veil. Remember what you see — Keepers of Ember never forget a page.",
  "Match four pairs before the Keeper does. Ready when you are.",
];

export function createSparks(seed = Date.now()): SparksState {
  const pool = shuffle(DECK, seed).slice(0, 8);
  // 4 pairs by duplicating house-matched concept: use first 4 cards twice as pair identities via same house pairs
  const pairCards = pool.slice(0, 4);
  const tiles: SparksTile[] = shuffle(
    pairCards.flatMap((c, i) => [
      { id: `a-${i}`, card: c, revealed: false, matched: false },
      {
        id: `b-${i}`,
        card: DECK.find((d) => d.house === c.house && d.rank === (c.rank + 3) % 10) ?? c,
        revealed: false,
        matched: false,
      },
    ]),
    seed + 7,
  );

  return {
    phase: "tutorial",
    tutorialStep: 0,
    tiles,
    selected: [],
    moves: 0,
    matches: 0,
    targetMatches: 4,
    message: TUTORIAL[0],
    keeperThinking: false,
    turn: "you",
  };
}

export function sparksAdvanceTutorial(state: SparksState): SparksState {
  if (state.phase !== "tutorial") return state;
  const next = state.tutorialStep + 1;
  if (next >= TUTORIAL.length) {
    return { ...state, phase: "playing", message: "Your turn — lift a veil.", tutorialStep: next };
  }
  return { ...state, tutorialStep: next, message: TUTORIAL[next] };
}

function checkMatch(a: SparksTile, b: SparksTile) {
  return a.card.house === b.card.house;
}

export function sparksSelect(state: SparksState, tileId: string): SparksState {
  if (state.phase !== "playing" || state.turn !== "you" || state.keeperThinking) return state;
  const tile = state.tiles.find((t) => t.id === tileId);
  if (!tile || tile.matched || tile.revealed) return state;
  if (state.selected.length >= 2) return state;

  const selected = [...state.selected, tileId];
  let tiles = state.tiles.map((t) => (t.id === tileId ? { ...t, revealed: true } : t));

  if (selected.length < 2) {
    return { ...state, selected, tiles, message: `You found ${HOUSES[tile.card.house].name}. Pick another.` };
  }

  const [id1, id2] = selected;
  const a = tiles.find((t) => t.id === id1)!;
  const b = tiles.find((t) => t.id === id2)!;
  const moves = state.moves + 1;

  if (checkMatch(a, b)) {
    tiles = tiles.map((t) =>
      t.id === id1 || t.id === id2 ? { ...t, matched: true, revealed: true } : t,
    );
    const matches = state.matches + 1;
    const won = matches >= state.targetMatches;
    return {
      ...state,
      tiles,
      selected: [],
      moves,
      matches,
      phase: won ? "won" : "playing",
      turn: won ? "you" : "keeper",
      message: won
        ? "You gathered the sparks. The House remembers your name."
        : `A ${HOUSES[a.card.house].name} pair! Keeper's turn…`,
      keeperThinking: !won,
    };
  }

  return {
    ...state,
    tiles,
    selected,
    moves,
    message: "Not the same House — remember them.",
    turn: "keeper",
    keeperThinking: true,
  };
}

export function sparksHideMiss(state: SparksState): SparksState {
  if (state.selected.length !== 2) return state;
  const [id1, id2] = state.selected;
  const a = state.tiles.find((t) => t.id === id1)!;
  const b = state.tiles.find((t) => t.id === id2)!;
  if (checkMatch(a, b)) return { ...state, selected: [] };
  const tiles = state.tiles.map((t) =>
    t.id === id1 || t.id === id2 ? { ...t, revealed: false } : t,
  );
  return { ...state, tiles, selected: [], keeperThinking: true, turn: "keeper" };
}

/** Keeper: remembers revealed cards, prefers known house pairs. */
export function sparksKeeperMove(state: SparksState): SparksState {
  if (state.phase !== "playing" || state.turn !== "keeper") return state;
  const hidden = state.tiles.filter((t) => !t.matched);

  const pickTwo = (): [SparksTile, SparksTile] => {
    for (let i = 0; i < hidden.length; i++) {
      for (let j = i + 1; j < hidden.length; j++) {
        if (hidden[i].card.house === hidden[j].card.house && Math.random() > 0.35) {
          return [hidden[i], hidden[j]];
        }
      }
    }
    const shuffled = shuffle(hidden, Date.now());
    return [shuffled[0], shuffled[1]];
  };

  if (hidden.length < 2) return state;
  const [a, b] = pickTwo();
  let tiles = state.tiles.map((t) =>
    t.id === a.id || t.id === b.id ? { ...t, revealed: true } : t,
  );
  const moves = state.moves + 1;

  if (checkMatch(a, b)) {
    tiles = tiles.map((t) =>
      t.id === a.id || t.id === b.id ? { ...t, matched: true, revealed: true } : t,
    );
    const remainingPairs = tiles.filter((t) => !t.matched).length / 2;
    if (remainingPairs === 0) {
      const phase = state.matches >= 2 ? "won" : "lost";
      return {
        ...state,
        tiles,
        moves,
        phase,
        turn: "you",
        keeperThinking: false,
        message:
          phase === "won"
            ? "You still held more sparks."
            : "The Keeper gathered the last pair. Try again.",
        selected: [],
      };
    }
    return {
      ...state,
      tiles,
      moves,
      selected: [],
      turn: "you",
      keeperThinking: false,
      message: `Keeper claimed ${HOUSES[a.card.house].name}. Your turn.`,
    };
  }

  return {
    ...state,
    tiles,
    selected: [a.id, b.id],
    moves,
    message: "Keeper missed. Your turn soon.",
    turn: "you",
    keeperThinking: false,
  };
}

export function sparksAfterKeeperMiss(state: SparksState): SparksState {
  if (state.selected.length !== 2) return { ...state, turn: "you" };
  const [id1, id2] = state.selected;
  const tiles = state.tiles.map((t) =>
    t.id === id1 || t.id === id2 ? { ...t, revealed: false } : t,
  );
  return { ...state, tiles, selected: [], turn: "you", message: "Your turn — lift a veil." };
}
