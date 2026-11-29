"use client";

import { motion } from "framer-motion";
import {
  HOUSES,
  SIGILS,
  PRINT,
  type Orientation,
  type TaleCard as TaleCardData,
} from "@/lib/deck";

type Size = "sm" | "md" | "lg" | "hero";

const SIZES: Record<Size, string> = {
  sm: "w-[72px]",
  md: "w-[110px]",
  lg: "w-[150px]",
  hero: "w-[200px] md:w-[240px]",
};

function HouseShape({
  shape,
  color,
  className = "",
}: {
  shape: (typeof HOUSES)[keyof typeof HOUSES]["shape"];
  color: string;
  className?: string;
}) {
  if (shape === "flame") {
    return (
      <path
        className={className}
        fill={color}
        d="M50 12 C42 28 30 34 30 52 C30 68 42 78 50 78 C58 78 70 68 70 52 C70 34 58 28 50 12 Z M50 42 C48 50 44 54 44 60 C44 64 47 67 50 67 C53 67 56 64 56 60 C56 54 52 50 50 42 Z"
      />
    );
  }
  if (shape === "wave") {
    return (
      <path
        className={className}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        d="M18 40 C28 28 38 28 48 40 C58 52 68 52 78 40 M18 58 C28 46 38 46 48 58 C58 70 68 70 78 58"
      />
    );
  }
  if (shape === "leaf") {
    return (
      <g className={className}>
        <path fill={color} d="M50 16 C72 34 74 62 50 84 C26 62 28 34 50 16 Z" />
        <path fill="none" stroke="#F5EFE3" strokeWidth="2" d="M50 24 V76 M50 48 C40 44 34 40 30 34 M50 56 C60 52 66 48 70 42" />
      </g>
    );
  }
  if (shape === "crystal") {
    return (
      <path
        className={className}
        fill={color}
        d="M50 14 L72 40 L50 86 L28 40 Z M50 14 L50 86 M28 40 H72"
        stroke="#F5EFE3"
        strokeWidth="1.5"
        fillOpacity="0.92"
      />
    );
  }
  return (
    <g className={className}>
      <circle cx="50" cy="50" r="26" fill="none" stroke={color} strokeWidth="7" />
      <circle cx="50" cy="50" r="10" fill={color} />
    </g>
  );
}

function TexturePattern({ id, texture, color }: { id: string; texture: string; color: string }) {
  if (texture === "hatch") {
    return (
      <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="6" stroke={color} strokeWidth="1.2" opacity="0.35" />
      </pattern>
    );
  }
  if (texture === "flow") {
    return (
      <pattern id={id} width="20" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 8 Q5 2 10 8 T20 8" fill="none" stroke={color} strokeWidth="1.2" opacity="0.3" />
      </pattern>
    );
  }
  if (texture === "veins") {
    return (
      <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M4 20 C10 10 14 10 20 4" fill="none" stroke={color} strokeWidth="1" opacity="0.28" />
      </pattern>
    );
  }
  if (texture === "facets") {
    return (
      <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
        <path d="M0 7 L7 0 L14 7 L7 14 Z" fill="none" stroke={color} strokeWidth="0.8" opacity="0.25" />
      </pattern>
    );
  }
  return (
    <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="3" r="0.8" fill={color} opacity="0.25" />
      <circle cx="6" cy="6" r="0.6" fill={color} opacity="0.2" />
    </pattern>
  );
}

function SigilMark({ sigilId, color }: { sigilId: TaleCardData["sigil"]; color: string }) {
  const common = { fill: "none", stroke: color, strokeWidth: 2.2, strokeLinecap: "round" as const };
  if (sigilId === "spark") {
    return <path {...common} d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" />;
  }
  if (sigilId === "tidepull") {
    return <path {...common} d="M3 8 C8 2 16 2 21 8 M3 14 C8 8 16 8 21 14 M3 20 C8 14 16 14 21 20" />;
  }
  if (sigilId === "thornbind") {
    return <path {...common} d="M12 2 V22 M12 8 L6 4 M12 8 L18 4 M12 16 L6 20 M12 16 L18 20" />;
  }
  if (sigilId === "glasscut") {
    return <path {...common} d="M12 2 L20 12 L12 22 L4 12 Z" />;
  }
  if (sigilId === "ashveil") {
    return (
      <>
        <circle {...common} cx="12" cy="12" r="8" />
        <circle {...common} cx="12" cy="12" r="3" />
      </>
    );
  }
  return <path {...common} d="M4 12 H20 M12 4 V20" />;
}

function EdgeGlyph({ value, x, y, rotate = 0, color }: { value: number; x: number; y: number; rotate?: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <circle r="9" fill="#F7F1E6" stroke={color} strokeWidth="1.4" />
      <text textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fill={color} fontFamily="var(--font-display), Georgia, serif">
        {value}
      </text>
    </g>
  );
}

export function CardFace({
  card,
  orientation = 0,
  className = "",
}: {
  card: TaleCardData;
  orientation?: Orientation;
  className?: string;
}) {
  const house = HOUSES[card.house];
  const sigil = SIGILS[card.sigil];
  const patternId = `tex-${card.id}`;

  return (
    <svg
      viewBox="0 0 250 350"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label={`${house.name} ${card.rank}, ${card.title}`}
    >
      <defs>
        <TexturePattern id={patternId} texture={house.texture} color={house.colorDeep} />
        <linearGradient id={`face-${card.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF6EC" />
          <stop offset="100%" stopColor="#E8DCC4" />
        </linearGradient>
        <filter id={`paper-${card.id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#fff" surfaceScale="0.6">
            <feDistantLight azimuth="40" elevation="55" />
          </feDiffuseLighting>
        </filter>
      </defs>

      <rect x="4" y="4" width="242" height="342" rx="16" fill={`url(#face-${card.id})`} stroke={house.colorDeep} strokeWidth="3" />
      <rect x="14" y="14" width="222" height="322" rx="12" fill={`url(#${patternId})`} opacity="0.55" />
      <rect x="14" y="14" width="222" height="322" rx="12" fill="none" stroke={house.color} strokeWidth="1.5" opacity="0.7" />

      {/* Corner rank + house cue */}
      <g>
        <text x="28" y="42" fontSize="28" fontWeight="700" fill={house.colorDeep} fontFamily="var(--font-display), Georgia, serif">
          {card.rank}
        </text>
        <g transform="translate(18 48) scale(0.28)">
          <HouseShape shape={house.shape} color={house.color} />
        </g>
      </g>
      <g transform="rotate(180 222 308)">
        <text x="28" y="42" fontSize="28" fontWeight="700" fill={house.colorDeep} fontFamily="var(--font-display), Georgia, serif">
          {card.rank}
        </text>
        <g transform="translate(18 48) scale(0.28)">
          <HouseShape shape={house.shape} color={house.color} />
        </g>
      </g>

      {/* Center emblem */}
      <g transform="translate(75 95) scale(1)">
        <circle cx="50" cy="50" r="48" fill={house.colorSoft} opacity="0.55" />
        <HouseShape shape={house.shape} color={house.color} />
      </g>

      <text x="125" y="220" textAnchor="middle" fontSize="16" fontWeight="600" fill={house.colorDeep} fontFamily="var(--font-display), Georgia, serif">
        {card.title}
      </text>
      <text x="125" y="242" textAnchor="middle" fontSize="10" fill="#5C5346" fontFamily="var(--font-body), system-ui, sans-serif">
        {house.name} · {house.emotion}
      </text>

      {/* Power sigil */}
      <g transform="translate(113 258)">
        <rect x="-16" y="-16" width="32" height="32" rx="8" fill="#1A1713" opacity="0.08" />
        <g transform="translate(-12 -12)">
          <SigilMark sigilId={card.sigil} color={house.colorDeep} />
        </g>
      </g>
      <text x="125" y="302" textAnchor="middle" fontSize="9" letterSpacing="0.12em" fill="#6B6256">
        {sigil.name.toUpperCase()}
      </text>

      {/* Fourfold edges — print-accurate */}
      <EdgeGlyph value={card.edges.n} x={125} y={28} color={house.colorDeep} />
      <EdgeGlyph value={card.edges.e} x={228} y={175} rotate={90} color={house.colorDeep} />
      <EdgeGlyph value={card.edges.s} x={125} y={322} rotate={180} color={house.colorDeep} />
      <EdgeGlyph value={card.edges.w} x={22} y={175} rotate={270} color={house.colorDeep} />

      {/* Orientation marker */}
      <g transform={`rotate(${orientation} 125 175)`} opacity="0.0">
        <polygon points="125,60 120,72 130,72" fill={house.color} />
      </g>
    </svg>
  );
}

export function CardBack({
  card,
  className = "",
}: {
  card: TaleCardData;
  className?: string;
}) {
  const house = HOUSES[card.house];
  const rising = card.veil === "rising";

  return (
    <svg viewBox="0 0 250 350" className={`h-full w-full ${className}`} role="img" aria-label={`Veiled ${house.family} ${card.veil}`}>
      <defs>
        <linearGradient id={`back-${card.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A221F" />
          <stop offset="100%" stopColor="#0C1110" />
        </linearGradient>
        <pattern id={`veil-${card.id}`} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2" cy="2" r="1.2" fill={house.color} opacity="0.35" />
        </pattern>
      </defs>
      <rect x="4" y="4" width="242" height="342" rx="16" fill={`url(#back-${card.id})`} stroke={house.color} strokeWidth="3" />
      <rect x="18" y="18" width="214" height="314" rx="12" fill={`url(#veil-${card.id})`} />
      <rect x="18" y="18" width="214" height="314" rx="12" fill="none" stroke={house.colorSoft} strokeWidth="1" opacity="0.4" />

      <text x="125" y="70" textAnchor="middle" fontSize="11" letterSpacing="0.28em" fill={house.colorSoft}>
        TALE MARKS
      </text>

      {/* Public veil fragment */}
      <g transform="translate(125 160)">
        <circle r="46" fill="none" stroke={house.color} strokeWidth="2.5" />
        <path
          d={rising ? "M0 18 L0 -22 M-12 -8 L0 -22 L12 -8" : "M0 -18 L0 22 M-12 8 L0 22 L12 8"}
          fill="none"
          stroke={house.colorSoft}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <text x="125" y="230" textAnchor="middle" fontSize="14" fontWeight="600" fill={house.colorSoft} fontFamily="var(--font-display), Georgia, serif">
        {rising ? "Rising" : "Falling"}
      </text>
      <text x="125" y="252" textAnchor="middle" fontSize="11" fill="#9AA39A">
        {house.family === "warm" ? "Warm family" : house.family === "cool" ? "Cool family" : "Stone family"}
      </text>
      <text x="125" y="300" textAnchor="middle" fontSize="9" letterSpacing="0.18em" fill="#6E776E">
        THE VEIL · PUBLIC
      </text>
    </svg>
  );
}

export function TaleCardView({
  card,
  face = "front",
  orientation = 0,
  size = "md",
  interactive = false,
  selected = false,
  dimmed = false,
  onClick,
  className = "",
}: {
  card: TaleCardData;
  face?: "front" | "back";
  orientation?: Orientation;
  size?: Size;
  interactive?: boolean;
  selected?: boolean;
  dimmed?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <motion.button
      type="button"
      disabled={!interactive && !onClick}
      onClick={onClick}
      whileHover={interactive || onClick ? { y: -6, scale: 1.03 } : undefined}
      whileTap={interactive || onClick ? { scale: 0.98 } : undefined}
      animate={{ rotate: orientation }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={[
        SIZES[size],
        "relative shrink-0 rounded-[14px] text-left shadow-[0_12px_30px_rgba(0,0,0,0.35)]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember)]",
        selected ? "ring-2 ring-[var(--ember)] ring-offset-2 ring-offset-[var(--ink)]" : "",
        dimmed ? "opacity-45" : "",
        onClick || interactive ? "cursor-pointer" : "cursor-default",
        className,
      ].join(" ")}
      style={{ aspectRatio: PRINT.cssAspect }}
      aria-pressed={selected}
    >
      <div className="h-full w-full overflow-hidden rounded-[14px]">
        {face === "front" ? (
          <CardFace card={card} orientation={orientation} />
        ) : (
          <CardBack card={card} />
        )}
      </div>
    </motion.button>
  );
}
