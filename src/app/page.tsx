import Link from "next/link";
import { GAMES, HOUSE_LIST, PREORDER_PRICE_INR } from "@/lib/deck";
import { HeroDeck } from "@/components/marketing/HeroDeck";
import { PreorderForm } from "@/components/marketing/PreorderForm";

export default function HomePage() {
  return (
    <div>
      {/* Hero — brand first, one composition */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 md:grid-cols-2 md:pt-16">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[var(--gold)]">A new kind of deck</p>
            <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
              Tale<span className="text-[var(--ember)]">Marks</span>
            </h1>
            <p className="mt-5 max-w-md text-lg whisper">
              Cards that turn the story. Four edges. A veiled back. Five houses of emotion —
              language-free, print-true, made for every table.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/play" className="btn-ember px-6 py-3 text-sm">
                Try a game free
              </Link>
              <Link href="/preorder" className="btn-ghost px-6 py-3 text-sm">
                Preorder ₹{PREORDER_PRICE_INR}
              </Link>
            </div>
          </div>
          <HeroDeck />
        </div>
      </section>

      {/* One job: the out-of-box idea */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grain-panel axis-grid p-8 md:p-12">
          <h2 className="font-display text-3xl md:text-4xl">Two quiet inventions</h2>
          <p className="mt-3 max-w-2xl whisper">
            A normal deck is only rank and suit. TaleMarks adds meaning you can feel with your hands.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-[var(--ember)]">Fourfold edges</p>
              <h3 className="font-display mt-1 text-2xl">Turn the card, turn the page</h3>
              <p className="mt-3 text-sm whisper">
                Each edge carries a different small value. Play upright, sideways, or upside-down —
                the same card becomes a new state. One pocket deck behaves like two hundred.
              </p>
            </div>
            <div>
              <p className="text-[var(--tide)]">Veiled backs</p>
              <h3 className="font-display mt-1 text-2xl">Everyone sees a fragment</h3>
              <p className="mt-3 text-sm whisper">
                Backs are not identical. Rising or Falling. Warm, cool, or stone family.
                Enough truth to bluff. Never enough to be sure — until the reveal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Houses */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Five Houses</h2>
            <p className="mt-2 whisper">Every mark belongs to a feeling.</p>
          </div>
          <Link href="/lore" className="text-sm text-[var(--ember)]">
            Read the lore →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HOUSE_LIST.map((h) => (
            <div key={h.id} className="grain-panel p-5">
              <div className="mb-3 h-2 w-10 rounded-full" style={{ background: h.color }} />
              <p className="font-display text-xl">{h.name}</p>
              <p className="text-sm text-[var(--gold)]">{h.emotion}</p>
              <p className="mt-2 text-xs whisper">{h.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Games */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl md:text-4xl">Four tables. One deck.</h2>
        <p className="mt-2 max-w-xl whisper">
          Tutorials and a rival Keeper for each game — human-feeling opponents, never cold machines.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {GAMES.map((g) => (
            <Link key={g.id} href={g.href} className="grain-panel group block p-6 transition hover:border-[rgba(224,122,61,0.35)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                    {g.audience} · {g.emotion}
                  </p>
                  <h3 className="font-display mt-1 text-2xl group-hover:text-[var(--ember)]">{g.name}</h3>
                </div>
                <span className="text-xs whisper">{g.time}</span>
              </div>
              <p className="mt-3 text-sm whisper">{g.blurb}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Preorder */}
      <section id="preorder" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="grain-panel p-8">
            <PreorderForm />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-3xl">Hold the story</h2>
            <p className="mt-3 whisper">
              Online cards are print-accurate — same proportions, houses, edges, and veils as the
              physical deck. Founding price <strong className="text-[var(--parchment)]">₹{PREORDER_PRICE_INR}</strong>.
              First print ships in India only. Play digitally from anywhere.
            </p>
            <ul className="mt-6 space-y-2 text-sm whisper">
              <li>— 50 story marks · ranks 0–9 · five houses</li>
              <li>— Colour, shape, and texture for touch &amp; colour-blind play</li>
              <li>— Zero words required on the face</li>
              <li>— Name + email only. No card numbers. No payment here.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
