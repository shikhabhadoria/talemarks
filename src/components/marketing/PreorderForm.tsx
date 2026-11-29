"use client";

import { useState } from "react";
import { PREORDER_PRICE_INR, PREORDER_REGION } from "@/lib/deck";

export function PreorderForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setStatus("err");
        setMessage(data.error || "Something went wrong.");
        return;
      }
      setStatus("ok");
      setMessage(data.message || "You're on the list.");
      setName("");
      setEmail("");
    } catch {
      setStatus("err");
      setMessage("Network hiccup — try once more.");
    }
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-3" : "space-y-4"}>
      {!compact && (
        <div className="mb-2">
          <p className="font-display text-3xl">Founding preorder</p>
          <p className="mt-2 text-sm whisper">
            Reserve a physical TaleMarks deck for <span className="text-[var(--ember)]">₹{PREORDER_PRICE_INR}</span>.
            {" "}{PREORDER_REGION} We only need your name and email — no payment details here.
          </p>
        </div>
      )}
      <label className="block text-sm">
        <span className="mb-1.5 block whisper">Your name</span>
        <input
          className="input-field"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="How should we write to you?"
          autoComplete="name"
          required
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block whisper">Email</span>
        <input
          className="input-field"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </label>
      <button type="submit" disabled={status === "loading"} className="btn-ember w-full px-5 py-3 text-sm disabled:opacity-60">
        {status === "loading" ? "Saving your place…" : `Reserve my deck · ₹${PREORDER_PRICE_INR}`}
      </button>
      <p className="text-xs whisper">
        Offline decks available in India only for this first run. International digital play is free forever on this site.
      </p>
      {message && (
        <p className={`text-sm ${status === "ok" ? "text-[var(--tide)]" : "text-[var(--ember)]"}`}>{message}</p>
      )}
    </form>
  );
}
