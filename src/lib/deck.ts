/** TaleMarks — language-free multi-axis deck (print-accurate data). */

export type HouseId = "ember" | "tide" | "thorn" | "glass" | "ash";
export type Orientation = 0 | 90 | 180 | 270;
export type EdgeKey = "n" | "e" | "s" | "w";
export type SigilId = "spark" | "tidepull" | "thornbind" | "glasscut" | "ashveil" | "wild";
export type VeilHeight = "rising" | "falling";
export type HouseFamily = "warm" | "cool" | "stone";

export interface House {
  id: HouseId;
  name: string;
  emotion: string;
  meaning: string;
  color: string;
  colorDeep: string;
  colorSoft: string;
  shape: "flame" | "wave" | "leaf" | "crystal" | "ring";
  texture: "hatch" | "flow" | "veins" | "facets" | "grain";
  family: HouseFamily;
  lore: string;
}

export interface Sigil {
  id: SigilId;
  name: string;
  meaning: string;
  cascadeEffect: "none" | "skip" | "reverse" | "draw2" | "wild" | "rotate";
}

export interface EdgeSet {
  n: number;
  e: number;
  s: number;
  w: number;
}

export interface TaleCard {
  id: string;
  house: HouseId;
  rank: number; // 0–9
  edges: EdgeSet;
  sigil: SigilId;
  veil: VeilHeight;
  title: string;
  whisper: string;
}

export const HOUSES: Record<HouseId, House> = {
  ember: {
    id: "ember",
    name: "Ember",
    emotion: "Courage",
    meaning: "The spark that refuses to go out",
    color: "#E07A3D",
    colorDeep: "#9C3F18",
    colorSoft: "#F3C39A",
    shape: "flame",
    texture: "hatch",
    family: "warm",
    lore: "Ember keeps the tales of first steps — the night you spoke up, the day you stayed.",
  },
  tide: {
    id: "tide",
    name: "Tide",
    emotion: "Memory",
    meaning: "What returns, softened and true",
    color: "#1F7A78",
    colorDeep: "#0E3F40",
    colorSoft: "#A8D4D1",
    shape: "wave",
    texture: "flow",
    family: "cool",
    lore: "Tide holds the stories we almost forgot — lullabies, lost names, returning faces.",
  },
  thorn: {
    id: "thorn",
    name: "Thorn",
    emotion: "Growth",
    meaning: "Beauty that learns through pressure",
    color: "#3B6B45",
    colorDeep: "#1C3724",
    colorSoft: "#B7D0B5",
    shape: "leaf",
    texture: "veins",
    family: "cool",
    lore: "Thorn tends the slow chapters — scars that became maps, patience that became strength.",
  },
  glass: {
    id: "glass",
    name: "Glass",
    emotion: "Truth",
    meaning: "Clarity that can cut or heal",
    color: "#6E91A8",
    colorDeep: "#2D4556",
    colorSoft: "#C9D9E4",
    shape: "crystal",
    texture: "facets",
    family: "cool",
    lore: "Glass keeps the honest pages — promises kept, mirrors faced, quiet revelations.",
  },
  ash: {
    id: "ash",
    name: "Ash",
    emotion: "Fate",
    meaning: "What remains after the fire",
    color: "#4A4540",
    colorDeep: "#1C1A18",
    colorSoft: "#D6C4A0",
    shape: "ring",
    texture: "grain",
    family: "stone",
    lore: "Ash guards endings that become beginnings — inheritance, endings, the gold in the soot.",
  },
};

export const HOUSE_LIST = Object.values(HOUSES);

export const SIGILS: Record<SigilId, Sigil> = {
  spark: {
    id: "spark",
    name: "Spark",
    meaning: "Ignite a sudden change",
    cascadeEffect: "draw2",
  },
  tidepull: {
    id: "tidepull",
    name: "Tidepull",
    meaning: "Pull the turn aside",
    cascadeEffect: "skip",
  },
  thornbind: {
    id: "thornbind",
    name: "Thornbind",
    meaning: "Reverse the path",
    cascadeEffect: "reverse",
  },
  glasscut: {
    id: "glasscut",
    name: "Glasscut",
    meaning: "Force a new orientation",
    cascadeEffect: "rotate",
  },
  ashveil: {
    id: "ashveil",
    name: "Ashveil",
    meaning: "Become any house",
    cascadeEffect: "wild",
  },
  wild: {
    id: "wild",
    name: "Wild",
    meaning: "Open possibility",
    cascadeEffect: "wild",
  },
};

const TITLES: Record<HouseId, string[]> = {
  ember: [
    "First Flame",
    "Brazen Step",
    "Warm Warning",
    "Kindling",
    "Bright Dare",
    "Heartforge",
    "Torchline",
    "Rising Heat",
    "Courage Bell",
    "Last Spark",
  ],
  tide: [
    "Quiet Shore",
    "Name in Foam",
    "Returning",
    "Salt Psalm",
    "Moonpull",
    "Deep Drawer",
    "Echo Basin",
    "Soft Undertow",
    "Memory Net",
    "Full Tide",
  ],
  thorn: [
    "Seedcrack",
    "Green Scar",
    "Climbing Vine",
    "Patient Root",
    "Bloom Pressure",
    "Briar Gate",
    "Leaf Letter",
    "Ring of Years",
    "Wild Orchard",
    "Crown Thorn",
  ],
  glass: [
    "Clear Pane",
    "Honest Edge",
    "Mirror Sip",
    "True Angle",
    "Crystal Vow",
    "Cut Light",
    "Still Pool",
    "Open Facet",
    "Bright Fracture",
    "Unbroken",
  ],
  ash: [
    "Cool Embers",
    "Gold Dust",
    "Hearth Ring",
    "Afterglow",
    "Inherited Key",
    "Soot Script",
    "Quiet Cinder",
    "Fate Coin",
    "Last Page",
    "Phoenix Dust",
  ],
};

const WHISPERS: Record<HouseId, string[]> = {
  ember: [
    "Speak before the dark settles.",
    "Warmth is also a kind of armor.",
    "A small fire can lead a whole night.",
    "Courage is practiced, not found.",
    "Hold the spark gently.",
    "Fear sits beside bravery — invite both.",
    "Some doors open only when you knock twice.",
    "Heat reveals what cold hid.",
    "You are allowed to begin again.",
    "Leave a light for whoever follows.",
  ],
  tide: [
    "What left will learn your name again.",
    "Memory prefers soft hands.",
    "Listen under the noise.",
    "Some truths arrive wet and quiet.",
    "Keep the lullaby, lose the weight.",
    "The shore remembers every footprint.",
    "Forgive the wave that took it.",
    "Return is also a choice.",
    "Salt preserves what sugar cannot.",
    "The deepest water is patient.",
  ],
  thorn: [
    "Growth asks for a little blood.",
    "Roots write in the dark.",
    "Patience is a sharp kindness.",
    "The scar became a map.",
    "Bloom anyway.",
    "Pressure teaches shape.",
    "Leave room for the next season.",
    "Not every cut is an ending.",
    "Tend what others overlook.",
    "Your garden includes the weeds you chose.",
  ],
  glass: [
    "Say the quiet true thing.",
    "Clarity can be gentle.",
    "A clean edge heals cleaner.",
    "Look once without flinching.",
    "Promises prefer daylight.",
    "Truth is a shared instrument.",
    "Break only what cages you.",
    "Mirrors do not invent faces.",
    "Honesty is a craft.",
    "Leave the window open a crack.",
  ],
  ash: [
    "Endings keep the gold.",
    "What remains is enough.",
    "Fate is a circle, not a chain.",
    "Carry the warm soot forward.",
    "Inheritance is a verb.",
    "After the fire, plant.",
    "Some doors close with mercy.",
    "Dust remembers the shape of the flame.",
    "Finish the page kindly.",
    "From ash, a quieter crown.",
  ],
};

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function edgesFor(houseIndex: number, rank: number): EdgeSet {
  // Deterministic, print-stable edge values 1–9 that feel distinct per orientation.
  const base = ((houseIndex * 11 + rank * 7) % 9) + 1;
  return {
    n: base,
    e: ((base + 2 + rank) % 9) + 1,
    s: ((base + 5) % 9) + 1,
    w: ((base + 7 + houseIndex) % 9) + 1,
  };
}

function sigilFor(house: HouseId, rank: number): SigilId {
  if (rank === 0) return "ashveil";
  if (rank === 9) return "glasscut";
  if (rank === 7) return "spark";
  if (rank === 5) return "tidepull";
  if (rank === 3) return "thornbind";
  const map: Record<HouseId, SigilId> = {
    ember: "spark",
    tide: "tidepull",
    thorn: "thornbind",
    glass: "glasscut",
    ash: "ashveil",
  };
  return map[house];
}

export function buildDeck(): TaleCard[] {
  const cards: TaleCard[] = [];
  HOUSE_LIST.forEach((house, hi) => {
    for (let rank = 0; rank <= 9; rank++) {
      const rand = mulberry32(hi * 100 + rank * 13 + 42);
      cards.push({
        id: `${house.id}-${rank}`,
        house: house.id,
        rank,
        edges: edgesFor(hi, rank),
        sigil: sigilFor(house.id, rank),
        veil: rank >= 5 ? "rising" : "falling",
        title: TITLES[house.id][rank],
        whisper: WHISPERS[house.id][rank] ?? WHISPERS[house.id][Math.floor(rand() * 10)],
      });
    }
  });
  return cards;
}

export const DECK = buildDeck();
export const DECK_BY_ID: Record<string, TaleCard> = Object.fromEntries(
  DECK.map((c) => [c.id, c]),
);

export function edgeKeyForOrientation(orientation: Orientation): EdgeKey {
  if (orientation === 0) return "n";
  if (orientation === 90) return "e";
  if (orientation === 180) return "s";
  return "w";
}

export function edgeValue(card: TaleCard, orientation: Orientation): number {
  return card.edges[edgeKeyForOrientation(orientation)];
}

export function shuffle<T>(items: T[], seed = Date.now()): T[] {
  const rand = mulberry32(seed >>> 0);
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const ORIENTATIONS: Orientation[] = [0, 90, 180, 270];

export const PRINT = {
  widthMm: 63.5,
  heightMm: 88.9,
  aspect: 2.5 / 3.5,
  /** CSS aspect for on-screen cards matching poker size */
  cssAspect: "2.5 / 3.5",
};

export const GAMES = [
  {
    id: "sparks",
    name: "Sparks",
    audience: "Kids",
    time: "5–10 min",
    blurb: "A gentle matching game where turning a card reveals another page of the same tale.",
    emotion: "Wonder",
    href: "/play/sparks",
  },
  {
    id: "cascade",
    name: "Cascade",
    audience: "Family",
    time: "10–20 min",
    blurb: "A racing game of houses and ranks. Sigils bend the flow — skip, reverse, wild.",
    emotion: "Joy",
    href: "/play/cascade",
  },
  {
    id: "veilstake",
    name: "Veilstake",
    audience: "Friends",
    time: "15–25 min",
    blurb: "Bluff with veiled backs. Everyone sees Rising or Falling — only you know the truth.",
    emotion: "Tension",
    href: "/play/veilstake",
  },
  {
    id: "axis-war",
    name: "Axis War",
    audience: "Competitors",
    time: "20–30 min",
    blurb: "Trick-taking where orientation is a declared state. One deck, four battlefields.",
    emotion: "Focus",
    href: "/play/axis-war",
  },
] as const;

export const PREORDER_PRICE_INR = 99;
export const PREORDER_REGION = "India first — physical decks ship within India for this founding run.";
