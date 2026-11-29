import { PreorderForm } from "@/components/marketing/PreorderForm";
import { PREORDER_PRICE_INR, PREORDER_REGION } from "@/lib/deck";

export const metadata = {
  title: "Preorder",
};

export default function PreorderPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Founding run</p>
          <h1 className="font-display mt-3 text-4xl md:text-5xl">Reserve your deck</h1>
          <p className="mt-4 whisper">
            Physical TaleMarks decks are <strong className="text-[var(--parchment)]">₹{PREORDER_PRICE_INR}</strong>.
            {" "}{PREORDER_REGION}
          </p>
          <ul className="mt-6 space-y-3 text-sm whisper">
            <li className="grain-panel p-4">We collect only your <strong className="text-[var(--parchment)]">name and email</strong>. No payment details on this site.</li>
            <li className="grain-panel p-4">You will get a note when the India print ships and how to complete payment offline / locally.</li>
            <li className="grain-panel p-4">Digital play stays free worldwide — tutorials and Keeper rivals included.</li>
          </ul>
        </div>
        <div className="grain-panel p-8">
          <PreorderForm />
        </div>
      </div>
    </div>
  );
}
