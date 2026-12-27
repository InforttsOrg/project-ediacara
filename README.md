<p align="center">
  <img src="assets/banner.jpg" alt="Ediacara — Market Sentiment Symphony" width="100%" />
</p>

<h1 align="center">Ediacara — Market Sentiment Symphony</h1>

<p align="center"><strong>Turn live market sentiment into procedural classical music at the Cloudflare edge.</strong></p>

<!-- github-badges:start -->
[![Stars](https://img.shields.io/github/stars/InforttsOrg/project-ediacara?style=flat-square&logo=github)](https://github.com/InforttsOrg/project-ediacara/stargazers) [![Forks](https://img.shields.io/github/forks/InforttsOrg/project-ediacara?style=flat-square&logo=github)](https://github.com/InforttsOrg/project-ediacara/network/members) [![Issues](https://img.shields.io/github/issues/InforttsOrg/project-ediacara?style=flat-square)](https://github.com/InforttsOrg/project-ediacara/issues) [![PRs](https://img.shields.io/github/issues-pr/InforttsOrg/project-ediacara?style=flat-square)](https://github.com/InforttsOrg/project-ediacara/pulls) [![Contributors](https://img.shields.io/github/contributors/InforttsOrg/project-ediacara?style=flat-square)](https://github.com/InforttsOrg/project-ediacara/graphs/contributors) [![Last Commit](https://img.shields.io/github/last-commit/InforttsOrg/project-ediacara?style=flat-square)](https://github.com/InforttsOrg/project-ediacara/commits)

[![Top Language](https://img.shields.io/github/languages/top/InforttsOrg/project-ediacara?style=flat-square)](https://github.com/InforttsOrg/project-ediacara) [![Repo Size](https://img.shields.io/github/repo-size/InforttsOrg/project-ediacara?style=flat-square)](https://github.com/InforttsOrg/project-ediacara) [![License](https://img.shields.io/github/license/InforttsOrg/project-ediacara?style=flat-square)](https://github.com/InforttsOrg/project-ediacara) [![Release](https://img.shields.io/github/v/release/InforttsOrg/project-ediacara?include_prereleases&style=flat-square)](https://github.com/InforttsOrg/project-ediacara/releases) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](https://github.com/InforttsOrg/project-ediacara/pulls)

[![CI: Deploy Frontend](https://github.com/InforttsOrg/project-ediacara/actions/workflows/deploy-frontend.yml/badge.svg)](https://github.com/InforttsOrg/project-ediacara/actions/workflows/deploy-frontend.yml)
<!-- github-badges:end -->

---

## What It Does

**Ediacara** translates live market sentiment into generative soundscapes. A Cloudflare Worker maps a ticker's momentum and mood into musical key, scale, tempo, and harmonic structure — while a Flutter Web console synthesizes it natively via Web Audio.

## Highlights

- **Ticker-to-Symphony API** — `/api/composition` converts live market signals into structured musical parameters in milliseconds.
- **Native Web Audio Synth** — Zero heavy media downloads; audio is generated live in the browser console.
- **Edge Tested** — Vitest suite runs directly inside `workerd` via `@cloudflare/vitest-pool-workers`.
- **Single-Deploy Simplicity** — Built Flutter Web assets are served straight through Cloudflare Workers `ASSETS` binding.

## Tech Stack

| Layer | Stack |
| --- | --- |
| Edge API | Cloudflare Workers (TypeScript) |
| Console UI | Flutter Web + Web Audio API |
| Testing | Vitest + `@cloudflare/vitest-pool-workers` |

## Quick Start

```bash
npm install
npm run dev        # run Worker locally on http://localhost:9904
npm run dev:ui     # hot-reload console on http://localhost:9909
npm run build:ui   # build Flutter Web console into public/
```

## Repository Layout

| Path | Purpose |
| --- | --- |
| `src/index.ts` | Worker serving `/api/composition` and static assets |
| `dashboard/` | Flutter Web player & procedural Web Audio synthesizer |
| `test/index.spec.ts` | `workerd` integration tests |
| `wrangler.jsonc` | Cloudflare Workers bindings and configuration |

<!-- github-insights:start -->

---

## Star History

<a href="https://star-history.com/#InforttsOrg/project-ediacara&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=inforttsorg/project-ediacara&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=inforttsorg/project-ediacara&type=Date" />
    <img alt="Star History" src="https://api.star-history.com/svg?repos=inforttsorg/project-ediacara&type=Date" />
  </picture>
</a>

## Contributors & Activity

<a href="https://github.com/InforttsOrg/project-ediacara/graphs/contributors">
  <img alt="Contributors" src="https://contrib.rocks/image?repo=InforttsOrg/project-ediacara" />
</a>

[Pulse](https://github.com/InforttsOrg/project-ediacara/pulse) · [Commit Activity](https://github.com/InforttsOrg/project-ediacara/graphs/commit-activity) · [Contributors](https://github.com/InforttsOrg/project-ediacara/graphs/contributors) · [Network](https://github.com/InforttsOrg/project-ediacara/network) · [Issues](https://github.com/InforttsOrg/project-ediacara/issues) · [Pull Requests](https://github.com/InforttsOrg/project-ediacara/pulls)

<!-- github-insights:end -->
