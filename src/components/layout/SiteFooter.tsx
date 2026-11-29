import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--line)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">TaleMarks</p>
          <p className="mt-2 max-w-sm text-sm whisper">
            A language-free story deck. Turn a card, turn a page. Veiled backs for bluffing.
            Fourfold edges for depth. Made to feel like something you inherited.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-[var(--gold)]">Explore</p>
          <div className="flex flex-col gap-2 whisper">
            <Link href="/gallery">Card gallery</Link>
            <Link href="/lore">Five Houses</Link>
            <Link href="/play">Try a game</Link>
            <Link href="/preorder">Founding preorder</Link>
          </div>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-[var(--gold)]">Founding run</p>
          <p className="whisper">
            Physical decks: <strong className="text-[var(--parchment)]">₹99</strong>
            <br />
            Ships in <strong className="text-[var(--parchment)]">India first</strong>.
            <br />
            No payment taken online — just your name and email.
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--line)] px-4 py-4 text-center text-xs whisper">
        © {new Date().getFullYear()} TaleMarks · Print-accurate cards · Same art online as offline
      </div>
    </footer>
  );
}
