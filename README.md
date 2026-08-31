# Mystery Cases

A small interactive web application for exploring fictional mystery cases. This repository contains a Vite + React frontend and a minimal Node server used for development and builds.

## Features
- Frontend: `client/` — React + TypeScript app using Vite
- Server: `server/` — minimal Node server entry used for production builds
- Tailwind, Radix UI, and other utilities included

## Quickstart
Install dependencies and run the dev server:

```bash
pnpm install
pnpm dev
```

Open http://localhost:5173 (or the host/port shown by Vite).

## Build
To build the frontend and bundle the server for production:

```bash
pnpm build
```

To preview the production build locally using Vite:

```bash
pnpm preview
```

## Project Layout
- `client/` — frontend app source
- `server/` — simple server entry and build script
- `patches/` — pnpm patches applied to dependencies

## Contributing
Small improvements and fixes welcome. Open an issue or submit a PR.

## License
MIT
