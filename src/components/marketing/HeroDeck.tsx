"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DECK } from "@/lib/deck";
import { TaleCardView } from "@/components/cards/TaleCard";
import type { Orientation } from "@/lib/deck";

const SHOW = [DECK[7], DECK[15], DECK[28], DECK[41]];

export function HeroDeck() {
  const [index, setIndex] = useState(0);
  const [orientation, setOrientation] = useState<Orientation>(0);
  const [face, setFace] = useState<"front" | "back">("front");

  useEffect(() => {
    const id = setInterval(() => {
      setOrientation((o) => ((o + 90) % 360) as Orientation);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % SHOW.length);
      setFace((f) => (f === "front" ? "back" : "front"));
    }, 5600);
    return () => clearInterval(id);
  }, []);

  const card = SHOW[index];

  return (
    <div className="relative mx-auto flex h-[420px] w-full max-w-md items-center justify-center">
      <div className="absolute inset-0 axis-grid rounded-[2rem] opacity-40" />
      <motion.div
        className="absolute h-40 w-40 rounded-full bg-[var(--ember)]/20 blur-3xl"
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={`${card.id}-${face}`}
          initial={{ opacity: 0, y: 24, rotateY: -18 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          exit={{ opacity: 0, y: -16, rotateY: 18 }}
          transition={{ duration: 0.55 }}
          className="relative z-10"
        >
          <TaleCardView card={card} face={face} orientation={orientation} size="hero" />
        </motion.div>
      </AnimatePresence>
      <p className="absolute bottom-2 left-0 right-0 text-center text-xs whisper">
        Same art you will hold — 2.5″ × 3.5″ print ratio
      </p>
    </div>
  );
}
