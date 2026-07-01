# Glory Okonofua Portfolio

Next.js portfolio website for Glory Okonofua, built at `/home/iyin/work/glory` in the same App Router style as `glorys-residence`.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Phosphor icons
- Motion reveal component

## Run Locally

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## Cloudflare Worker

This project is configured for Cloudflare Workers with OpenNext.

- Build command: `pnpm opennextjs-cloudflare build`
- Deploy command: `pnpm opennextjs-cloudflare deploy`
- Version command: `pnpm opennextjs-cloudflare upload`
- `gloryokonofua.com` must be an active Cloudflare zone before Wrangler can attach the custom domains.

The Worker is configured for `gloryokonofua.com` and `www.gloryokonofua.com` in `wrangler.jsonc`.

## Content Notes

LinkedIn is not fully readable without authentication, so the draft uses public profile signals and conservative portfolio positioning.

Confirmed contact details:

- Email: `gloryokonofua@gmail.com`
- Location: Lisbon, Portugal
