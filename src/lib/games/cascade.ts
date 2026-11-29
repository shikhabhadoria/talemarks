import {
  DECK,
  SIGILS,
  shuffle,
  type HouseId,
  type TaleCard,
} from "@/lib/deck";

export type CascadePhase = "tutorial" | "playing" | "won" | "lost";

export interface CascadeState {
  phase: CascadePhase;
  tutorialStep: number;
  deck: TaleCard[];
  discard: TaleCard[];
  you: TaleCard[];
  keeper: TaleCard[];
  currentHouse: HouseId | "any";
  currentRank: number | "any";
  direction: 1 | -1;
  turn: "you" | "keeper";
  message: string;
  pendingDraw: number;
  mustRotate: boolean;
}

const TUTORIAL = [
  "Cascade is a family race. Match the House colour or the rank number on the discard.",
  "Sigils bend the river: Spark draws two, Tidepull skips, Thornbind reverses, Glasscut forces a turn of the card, Ashveil is wild.",
  "Empty your hand first. The Keeper of Tide never hurries — until they do.",
];

function draw(deck: TaleCard[], n: number): { cards: TaleCard[]; deck: TaleCard[] } {
  let d = [...deck];
  if (d.length < n) d = [...d, ...shuffle(DECK, Date.now())];
  const cards = d.slice(0, n);
  return { cards, deck: d.slice(n) };
}

export function createCascade(seed = Date.now()): CascadeState {
  let deck = shuffle(DECK, seed);
  const youDraw = draw(deck, 7);
  deck = youDraw.deck;
  const keeperDraw = draw(deck, 7);
  deck = keeperDraw.deck;
  const start = draw(deck, 1);
  const top = start.cards[0];
  return {
    phase: "tutorial",
    tutorialStep: 0,
    deck: start.deck,
    discard: [top],
    you: youDraw.cards,
    keeper: keeperDraw.cards,
    currentHouse: top.house,
    currentRank: top.rank,
    direction: 1,
    turn: "you",
    message: TUTORIAL[0],
    pendingDraw: 0,
    mustRotate: false,
  };
}

export function cascadeAdvanceTutorial(state: CascadeState): CascadeState {
  if (state.phase !== "tutorial") return state;
  const next = state.tutorialStep + 1;
  if (next >= TUTORIAL.length) {
    return { ...state, phase: "playing", tutorialStep: next, message: "Your turn — play a matching mark." };
  }
  return { ...state, tutorialStep: next, message: TUTORIAL[next] };
}

export function canPlay(card: TaleCard, state: CascadeState): boolean {
  if (state.pendingDraw > 0) {
    return SIGILS[card.sigil].cascadeEffect === "draw2" || SIGILS[card.sigil].cascadeEffect === "wild";
  }
  if (SIGILS[card.sigil].cascadeEffect === "wild") return true;
  if (state.currentHouse === "any" || state.currentRank === "any") return true;
  return card.house === state.currentHouse || card.rank === state.currentRank;
}

function applySigil(
  state: CascadeState,
  card: TaleCard,
  nextTurn: "you" | "keeper",
): Pick<CascadeState, "direction" | "pendingDraw" | "mustRotate" | "turn" | "currentHouse" | "message"> & {
  skip: boolean;
} {
  const effect = SIGILS[card.sigil].cascadeEffect;
  let direction = state.direction;
  let pendingDraw = state.pendingDraw;
  let mustRotate = false;
  let turn = nextTurn;
  let currentHouse: HouseId | "any" = card.house;
  let message = `Played ${card.title}.`;
  let skip = false;

  if (effect === "draw2") {
    pendingDraw += 2;
    message = `Spark! ${pendingDraw} marks to draw.`;
  } else if (effect === "skip") {
    skip = true;
    turn = nextTurn === "you" ? "keeper" : "you";
    turn = nextTurn; // skip means same player effectively... 2p: skip = you play again
    turn = nextTurn === "you" ? "you" : "keeper";
    // In 2p, skip opponent → current player goes again. After we set turn to next, flip back.
    message = "Tidepull — the other Keeper is skipped.";
  } else if (effect === "reverse") {
    direction = (direction * -1) as 1 | -1;
    message = "Thornbind reverses the flow.";
  } else if (effect === "rotate") {
    mustRotate = true;
    message = "Glasscut — the axis must turn next play.";
  } else if (effect === "wild") {
    currentHouse = "any";
    message = "Ashveil — any House may follow.";
  }

  // 2-player skip: after playing, turn would go to opponent; skip keeps it with player who just played... 
  // We'll handle in playCard.
  return { direction, pendingDraw, mustRotate, turn, currentHouse, message, skip };
}

export function cascadePlay(state: CascadeState, cardId: string, chosenHouse?: HouseId): CascadeState {
  if (state.phase !== "playing" || state.turn !== "you") return state;
  const idx = state.you.findIndex((c) => c.id === cardId);
  if (idx < 0) return state;
  const card = state.you[idx];
  if (!canPlay(card, state)) return { ...state, message: "That mark does not fit the cascade." };

  const you = state.you.filter((c) => c.id !== cardId);
  const discard = [...state.discard, card];
  const nextTurn: "you" | "keeper" = "keeper";
  const applied = applySigil(state, card, nextTurn);

  let currentHouse = applied.currentHouse;
  if (SIGILS[card.sigil].cascadeEffect === "wild" && chosenHouse) {
    currentHouse = chosenHouse;
  }

  let turn: "you" | "keeper" = "keeper";
  if (applied.skip) turn = "you"; // 2p skip opponent

  if (you.length === 0) {
    return {
      ...state,
      you,
      discard,
      currentHouse,
      currentRank: card.rank,
      direction: applied.direction,
      pendingDraw: 0,
      mustRotate: false,
      turn: "you",
      phase: "won",
      message: "Cascade complete — your hand is empty.",
    };
  }

  return {
    ...state,
    you,
    discard,
    currentHouse,
    currentRank: SIGILS[card.sigil].cascadeEffect === "wild" ? "any" : card.rank,
    direction: applied.direction,
    pendingDraw: applied.pendingDraw,
    mustRotate: applied.mustRotate,
    turn,
    message: applied.message + (turn === "keeper" ? " Keeper's move…" : " Play again."),
  };
}

export function cascadeDraw(state: CascadeState): CascadeState {
  if (state.phase !== "playing" || state.turn !== "you") return state;
  const n = Math.max(1, state.pendingDraw);
  const { cards, deck } = draw(state.deck, n);
  return {
    ...state,
    deck,
    you: [...state.you, ...cards],
    pendingDraw: 0,
    turn: "keeper",
    message: n > 1 ? `You drew ${n}. Keeper's turn.` : "You drew one. Keeper's turn.",
  };
}

export function cascadeKeeper(state: CascadeState): CascadeState {
  if (state.phase !== "playing" || state.turn !== "keeper") return state;

  if (state.pendingDraw > 0) {
    const stackable = state.keeper.find(
      (c) => SIGILS[c.sigil].cascadeEffect === "draw2" || SIGILS[c.sigil].cascadeEffect === "wild",
    );
    if (!stackable) {
      const { cards, deck } = draw(state.deck, state.pendingDraw);
      return {
        ...state,
        deck,
        keeper: [...state.keeper, ...cards],
        pendingDraw: 0,
        turn: "you",
        message: `Keeper drew ${cards.length}. Your turn.`,
      };
    }
  }

  const playable = state.keeper.filter((c) => canPlay(c, state));
  if (playable.length === 0) {
    const { cards, deck } = draw(state.deck, 1);
    return {
      ...state,
      deck,
      keeper: [...state.keeper, ...cards],
      turn: "you",
      message: "Keeper drew. Your turn.",
    };
  }

  // Prefer sigils when ahead, else lowest rank
  const card =
    playable.find((c) => SIGILS[c.sigil].cascadeEffect !== "none") ??
    [...playable].sort((a, b) => a.rank - b.rank)[0];

  const keeper = state.keeper.filter((c) => c.id !== card.id);
  const discard = [...state.discard, card];
  const applied = applySigil(state, card, "you");
  let turn: "you" | "keeper" = "you";
  if (applied.skip) turn = "keeper";

  if (keeper.length === 0) {
    return {
      ...state,
      keeper,
      discard,
      phase: "lost",
      turn: "you",
      message: "The Keeper emptied their hand. Another round?",
      currentHouse: card.house,
      currentRank: card.rank,
      pendingDraw: 0,
    };
  }

  return {
    ...state,
    keeper,
    discard,
    currentHouse: applied.currentHouse === "any" ? state.keeper[0]?.house ?? card.house : applied.currentHouse,
    currentRank: SIGILS[card.sigil].cascadeEffect === "wild" ? "any" : card.rank,
    direction: applied.direction,
    pendingDraw: applied.pendingDraw,
    mustRotate: applied.mustRotate,
    turn,
    message: `Keeper played ${card.title}.` + (turn === "you" ? " Your turn." : ""),
  };
}
