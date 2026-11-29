import { NextResponse } from "next/server";
import { addPreorder, listPreorders } from "@/lib/preorders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { name?: string; email?: string };
    const result = await addPreorder({
      name: body.name ?? "",
      email: body.email ?? "",
    });
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({
      ok: true,
      message: "You're on the founding list. We'll write when decks ship in India.",
      id: result.preorder.id,
    });
  } catch {
    return NextResponse.json({ error: "Could not save your place. Try again." }, { status: 500 });
  }
}

export async function GET() {
  const all = await listPreorders();
  return NextResponse.json({ count: all.length });
}
