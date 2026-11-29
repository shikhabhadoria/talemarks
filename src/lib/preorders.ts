import { promises as fs } from "fs";
import path from "path";

export interface Preorder {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  priceInr: number;
  region: "india";
}

const DATA_DIR = process.env.TALEMARKS_DATA_DIR || path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "preorders.json");

async function ensure() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, "[]", "utf8");
  }
}

export async function listPreorders(): Promise<Preorder[]> {
  await ensure();
  const raw = await fs.readFile(FILE, "utf8");
  try {
    return JSON.parse(raw) as Preorder[];
  } catch {
    return [];
  }
}

export async function addPreorder(input: {
  name: string;
  email: string;
}): Promise<{ ok: true; preorder: Preorder } | { ok: false; error: string }> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  if (name.length < 2) return { ok: false, error: "Please share your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "That email does not look right." };
  }

  const existing = await listPreorders();
  if (existing.some((p) => p.email === email)) {
    return { ok: false, error: "This email is already on the founding list." };
  }

  const preorder: Preorder = {
    id: `tm_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    name,
    email,
    createdAt: new Date().toISOString(),
    priceInr: 99,
    region: "india",
  };

  existing.push(preorder);
  await fs.writeFile(FILE, JSON.stringify(existing, null, 2), "utf8");
  return { ok: true, preorder };
}
