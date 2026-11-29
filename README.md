# TaleMarks

Cards that turn the story.

A language-free 50-card deck with **fourfold edges** and **veiled backs**. Five Houses of emotion. Four playable games with tutorials and Keeper rivals.

## Brand

- **Name:** TaleMarks (warm, intuitive — not a technical compound)
- **Suggested domain:** `talemarks.com` (WHOIS free at build time) · backup `liora.game` / `folkmarks.com`
- **Founding preorder:** ₹99 · name + email only · physical decks **India first**

## Games

| Game | Audience | Hook |
|------|----------|------|
| Sparks | Kids | House matching memory |
| Cascade | Family | Uno-style race with sigils |
| Veilstake | Friends | Bluff on veiled backs |
| Axis War | Competitors | Trick-taking with declared orientation |

## Develop

```bash
npm install
npm run dev
```

## Deploy (Docker)

```bash
docker compose up -d --build
```

App listens on `127.0.0.1:6010`. Put Caddy in front:

```
talemarks.129.225.81.100.sslip.io {
  reverse_proxy 127.0.0.1:6010
}
```

## Stack

Next.js 15 · TypeScript · Tailwind 4 · Framer Motion · JSON file preorder store (no DB container required)
