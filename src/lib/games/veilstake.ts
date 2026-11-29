import { DECK, shuffle, type TaleCard } from "@/lib/deck";

export type VeilPhase = "tutorial" | "deal" | "bet" | "reveal" | "won" | "lost" | "push";

export interface VeilstakeState {
  phase: VeilPhase;
  tutorialStep: number;
  you: TaleCard[];
  keeper: TaleCard[];
  yourBet: "high" | "low" | null;
  keeperBet: "high" | "low" | null;
  yourScore: number;
  keeperScore: number;
  chipsYou: number;
  chipsKeeper: number;
  pot: number;
  message: string;
  round: number;
}

const TUTORIAL = [
  "Veilstake is a game of half-truths. Everyone sees the backs: Rising or Falling, and the family.",
  "You bet whether your three marks total higher or lower than the Keeper's — without looking at faces yet.",
  "Then the veils lift. Highest correct confidence wins the pot. Three rounds.",
];

function handTotal(cards: TaleCard[]) {
  return cards.reduce((s, c) => s + c.rank, 0);
}

function publicHint(cards: TaleCard[]) {
  const rising = cards.filter((c) => c.veil === "rising").length;
  return { rising, falling: cards.length - rising };
}

export function createVeilstake(seed = Date.now()): VeilstakeState {
  const deck = shuffle(DECK, seed);
  return {
    phase: "tutorial",
    tutorialStep: 0,
    you: deck.slice(0, 3),
    keeper: deck.slice(3, 6),
    yourBet: null,
    keeperBet: null,
    yourScore: 0,
    keeperScore: 0,
    chipsYou: 5,
    chipsKeeper: 5,
    pot: 0,
    message: TUTORIAL[0],
    round: 1,
  };
}

export function veilAdvanceTutorial(state: VeilstakeState): VeilstakeState {
  if (state.phase !== "tutorial") return state;
  const next = state.tutorialStep + 1;
  if (next >= TUTORIAL.length) {
    return {
      ...state,
      phase: "bet",
      tutorialStep: next,
      pot: 2,
      chipsYou: state.chipsYou - 1,
      chipsKeeper: state.chipsKeeper - 1,
      message: `Round ${state.round}. Read the veils. Bet high or low.`,
    };
  }
  return { ...state, tutorialStep: next, message: TUTORIAL[next] };
}

function keeperChooseBet(you: TaleCard[], keeper: TaleCard[]): "high" | "low" {
  const youHint = publicHint(you);
  const keeperHint = publicHint(keeper);
  // Rising suggests higher ranks (by deck design rank>=5)
  const youEst = youHint.rising * 7 + youHint.falling * 2;
  const keeperEst = keeperHint.rising * 7 + keeperHint.falling * 2;
  return keeperEst >= youEst ? "high" : "low";
}

export function veilBet(state: VeilstakeState, bet: "high" | "low"): VeilstakeState {
  if (state.phase !== "bet") return state;
  const keeperBet = keeperChooseBet(state.you, state.keeper);
  const yourTotal = handTotal(state.you);
  const keeperTotal = handTotal(state.keeper);
  const youHigher = yourTotal > keeperTotal;
  const youCorrect =
    (bet === "high" && youHigher) || (bet === "low" && !youHigher && yourTotal !== keeperTotal);
  const keeperCorrect =
    (keeperBet === "high" && !youHigher && yourTotal !== keeperTotal) ||
    (keeperBet === "low" && youHigher);

  let chipsYou = state.chipsYou;
  let chipsKeeper = state.chipsKeeper;
  let message = `You ${yourTotal} · Keeper ${keeperTotal}. `;

  if (yourTotal === keeperTotal) {
    chipsYou += 1;
    chipsKeeper += 1;
    message += "A push — ante returns.";
  } else if (youCorrect && !keeperCorrect) {
    chipsYou += state.pot;
    message += "Your read was true. You take the pot.";
  } else if (keeperCorrect && !youCorrect) {
    chipsKeeper += state.pot;
    message += "The Keeper read the veils better.";
  } else if (youHigher) {
    chipsYou += state.pot;
    message += "Both saw clearly — higher hand takes it.";
  } else {
    chipsKeeper += state.pot;
    message += "Both saw clearly — Keeper's higher hand.";
  }

  return {
    ...state,
    yourBet: bet,
    keeperBet,
    yourScore: yourTotal,
    keeperScore: keeperTotal,
    chipsYou,
    chipsKeeper,
    pot: 0,
    phase: "reveal",
    message,
  };
}

export function veilNextRound(state: VeilstakeState, seed = Date.now()): VeilstakeState {
  if (state.round >= 3) {
    const phase = state.chipsYou >= state.chipsKeeper ? "won" : "lost";
    return {
      ...state,
      phase,
      message:
        phase === "won"
          ? "Three rounds done. You leave the table richer in chips — and in stories."
          : "Three rounds done. The Keeper keeps the larger pile. Rematch?",
    };
  }
  if (state.chipsYou <= 0 || state.chipsKeeper <= 0) {
    return {
      ...state,
      phase: state.chipsYou > 0 ? "won" : "lost",
      message: state.chipsYou > 0 ? "Keeper is out of chips." : "You are out of chips.",
    };
  }
  const deck = shuffle(DECK, seed + state.round);
  return {
    ...state,
    round: state.round + 1,
    you: deck.slice(0, 3),
    keeper: deck.slice(3, 6),
    yourBet: null,
    keeperBet: null,
    yourScore: 0,
    keeperScore: 0,
    pot: 2,
    chipsYou: state.chipsYou - 1,
    chipsKeeper: state.chipsKeeper - 1,
    phase: "bet",
    message: `Round ${state.round + 1}. Fresh veils.`,
  };
}
