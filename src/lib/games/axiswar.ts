import {
  DECK,
  ORIENTATIONS,
  edgeValue,
  shuffle,
  type Orientation,
  type TaleCard,
} from "@/lib/deck";

export type AxisPhase = "tutorial" | "playing" | "won" | "lost";

export interface PlayedMark {
  card: TaleCard;
  orientation: Orientation;
  owner: "you" | "keeper";
}

export interface AxisState {
  phase: AxisPhase;
  tutorialStep: number;
  you: TaleCard[];
  keeper: TaleCard[];
  trick: PlayedMark[];
  ledOrientation: Orientation | null;
  ledHouse: TaleCard["house"] | null;
  tricksYou: number;
  tricksKeeper: number;
  turn: "you" | "keeper";
  message: string;
  lastTrickWinner: "you" | "keeper" | null;
}

const TUTORIAL = [
  "Axis War is trick-taking with a twist: when you lead, you declare an orientation — which edge counts.",
  "Follow the led House if you can. Highest edge value on the declared axis wins the trick.",
  "Win more tricks than the Keeper. Five cards each. Begin when ready.",
];

export function createAxisWar(seed = Date.now()): AxisState {
  const deck = shuffle(DECK, seed);
  return {
    phase: "tutorial",
    tutorialStep: 0,
    you: deck.slice(0, 5),
    keeper: deck.slice(5, 10),
    trick: [],
    ledOrientation: null,
    ledHouse: null,
    tricksYou: 0,
    tricksKeeper: 0,
    turn: "you",
    message: TUTORIAL[0],
    lastTrickWinner: null,
  };
}

export function axisAdvanceTutorial(state: AxisState): AxisState {
  if (state.phase !== "tutorial") return state;
  const next = state.tutorialStep + 1;
  if (next >= TUTORIAL.length) {
    return { ...state, phase: "playing", tutorialStep: next, message: "Lead a mark — and choose its axis." };
  }
  return { ...state, tutorialStep: next, message: TUTORIAL[next] };
}

export function legalAxisPlays(state: AxisState, hand: TaleCard[]): TaleCard[] {
  if (!state.ledHouse || state.trick.length === 0) return hand;
  const follow = hand.filter((c) => c.house === state.ledHouse);
  return follow.length ? follow : hand;
}

function resolveTrick(trick: PlayedMark[], ledOrientation: Orientation): "you" | "keeper" {
  let best = trick[0];
  let bestVal = edgeValue(best.card, ledOrientation);
  for (let i = 1; i < trick.length; i++) {
    const p = trick[i];
    const v = edgeValue(p.card, ledOrientation);
    // Must follow house to compete — off-house only wins if nobody followed... simplify: highest edge always among those matching led house; else among all
    const ledHouse = trick[0].card.house;
    const bestFollows = best.card.house === ledHouse;
    const pFollows = p.card.house === ledHouse;
    if (pFollows && !bestFollows) {
      best = p;
      bestVal = v;
    } else if (pFollows === bestFollows && v > bestVal) {
      best = p;
      bestVal = v;
    }
  }
  return best.owner;
}

export function axisPlay(
  state: AxisState,
  cardId: string,
  orientation: Orientation,
): AxisState {
  if (state.phase !== "playing" || state.turn !== "you") return state;
  const legal = legalAxisPlays(state, state.you);
  const card = legal.find((c) => c.id === cardId);
  if (!card) return { ...state, message: "Follow the led House if you can." };

  const you = state.you.filter((c) => c.id !== cardId);
  const isLead = state.trick.length === 0;
  const ledOrientation = isLead ? orientation : state.ledOrientation!;
  const ledHouse = isLead ? card.house : state.ledHouse!;
  const trick = [...state.trick, { card, orientation: isLead ? orientation : ledOrientation, owner: "you" as const }];

  if (trick.length === 1) {
    return {
      ...state,
      you,
      trick,
      ledOrientation,
      ledHouse,
      turn: "keeper",
      message: `You led ${card.title} on the ${ledOrientation}° axis. Keeper responds…`,
    };
  }

  // resolve
  const winner = resolveTrick(trick, ledOrientation);
  const tricksYou = state.tricksYou + (winner === "you" ? 1 : 0);
  const tricksKeeper = state.tricksKeeper + (winner === "keeper" ? 1 : 0);
  const handsEmpty = you.length === 0 && state.keeper.length === 0;

  if (handsEmpty) {
    const phase = tricksYou >= tricksKeeper ? "won" : "lost";
    return {
      ...state,
      you,
      trick: [],
      ledOrientation: null,
      ledHouse: null,
      tricksYou,
      tricksKeeper,
      turn: winner,
      lastTrickWinner: winner,
      phase,
      message:
        phase === "won"
          ? `Final ${tricksYou}–${tricksKeeper}. The axis favoured you.`
          : `Final ${tricksYou}–${tricksKeeper}. The Keeper held the stronger edges.`,
    };
  }

  return {
    ...state,
    you,
    trick: [],
    ledOrientation: null,
    ledHouse: null,
    tricksYou,
    tricksKeeper,
    turn: winner,
    lastTrickWinner: winner,
    message: `${winner === "you" ? "You" : "Keeper"} won the trick (${tricksYou}–${tricksKeeper}).`,
  };
}

export function axisKeeper(state: AxisState): AxisState {
  if (state.phase !== "playing" || state.turn !== "keeper") return state;

  if (state.trick.length === 0) {
    // Keeper leads — pick highest edge among random orientation
    const orientation = ORIENTATIONS[Math.floor(Math.random() * 4)];
    const card = [...state.keeper].sort(
      (a, b) => edgeValue(b, orientation) - edgeValue(a, orientation),
    )[0];
    const keeper = state.keeper.filter((c) => c.id !== card.id);
    return {
      ...state,
      keeper,
      trick: [{ card, orientation, owner: "keeper" }],
      ledOrientation: orientation,
      ledHouse: card.house,
      turn: "you",
      message: `Keeper led ${card.title} on the ${orientation}° axis. Your response.`,
    };
  }

  // Follow
  const ledOrientation = state.ledOrientation!;
  const legal = legalAxisPlays(state, state.keeper);
  const ledVal = edgeValue(state.trick[0].card, ledOrientation);
  const winners = legal.filter((c) => edgeValue(c, ledOrientation) > ledVal);
  const card =
    winners.sort((a, b) => edgeValue(a, ledOrientation) - edgeValue(b, ledOrientation))[0] ??
    [...legal].sort((a, b) => edgeValue(a, ledOrientation) - edgeValue(b, ledOrientation))[0];

  const keeper = state.keeper.filter((c) => c.id !== card.id);
  const trick = [...state.trick, { card, orientation: ledOrientation, owner: "keeper" as const }];
  const winner = resolveTrick(trick, ledOrientation);
  const tricksYou = state.tricksYou + (winner === "you" ? 1 : 0);
  const tricksKeeper = state.tricksKeeper + (winner === "keeper" ? 1 : 0);
  const handsEmpty = state.you.length === 0 && keeper.length === 0;

  if (handsEmpty) {
    const phase = tricksYou >= tricksKeeper ? "won" : "lost";
    return {
      ...state,
      keeper,
      trick: [],
      ledOrientation: null,
      ledHouse: null,
      tricksYou,
      tricksKeeper,
      turn: winner,
      lastTrickWinner: winner,
      phase,
      message:
        phase === "won"
          ? `Final ${tricksYou}–${tricksKeeper}. You take the axis.`
          : `Final ${tricksYou}–${tricksKeeper}. Keeper prevails.`,
    };
  }

  return {
    ...state,
    keeper,
    trick: [],
    ledOrientation: null,
    ledHouse: null,
    tricksYou,
    tricksKeeper,
    turn: winner,
    lastTrickWinner: winner,
    message: `${winner === "you" ? "You" : "Keeper"} won the trick (${tricksYou}–${tricksKeeper}).`,
  };
}
