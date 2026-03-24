# Escher Automate

Browser-based recursive drawing tool for Escher / Droste-style images.

This repository currently ships the public MIT-licensed project scaffold: a Vite + React + TypeScript app, a Zustand-backed document model, an editor/compositor/warp module split, and a small interactive shell that mirrors the rendering pipeline from the technical spec.

## Current Status

- Project scaffolded with React, TypeScript, Vite, Zustand, and react-konva
- Core document types and store wired for `layers`, `anchor`, `innerFrame`, and `warp`
- Pure compositor and CPU warp utilities added as the first API contracts
- Interactive preview renders guide layers, anchor placement, inner frame, and warp controls
- Roadmap and module contracts checked in for phased implementation

## Stack

- React
- TypeScript
- Vite
- Zustand
- react-konva / Konva
- Canvas 2D first, WebGL later

## Scripts

- `npm run dev` starts the local app
- `npm run build` runs TypeScript build checks and creates a production bundle
- `npm run lint` runs ESLint

## Project Docs

- [ROADMAP.md](./ROADMAP.md)
- [docs/api-contracts.md](./docs/api-contracts.md)

## Planned Hosting

- Cloudflare Pages + Workers
- Vercel as fallback

## License

[MIT](./LICENSE)
