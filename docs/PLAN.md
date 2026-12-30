# GLA Faculty Tournament: plan

A 3D browser fighting game for GLA University, Mathura. Faculty members are the fighters, campus locations are the arenas, and each fighter has the superpowers the client asked for. It keeps the fight rules of Proof by Combat; every character, arena, text and menu is replaced.

## Architecture
```
input -> Game -> Fight.step() at a fixed 60 Hz -> events -> Stage (three.js), UI, Audio
                 Bot.think() supplies the CPU's input
native/ (Blood) -> src/native/*.wasm -> heavy number work, called by the renderer
api/    (Azure Functions) -> two-player matching, anonymous statistics
```

## Where Blood is used, and why
Measured on an 8-core Apple silicon Mac:

| Work | Cost in TypeScript | Decision |
| --- | --- | --- |
| Fight rules and CPU player | about 1.3 microseconds a tick, 0.008% of a 60 FPS frame | Stay in TypeScript: nothing to gain |
| Surface textures at startup | about 100 ms, blocking the page | **In Blood**: about 35 ms |
| Drawing (shaders, shadows, glow) | most of each frame | GPU work: tuned in three.js, not in Blood |

Move more to Blood only when a measurement shows it costs real time. The built `.wasm` is committed, so a deploy never depends on the pre-alpha Blood toolchain.

## Steps
1. Private GitHub repo, Azure Static Web App (Free), deploy on every push to `main`, https://gle.akshatcodes.me.
2. First Blood module: startup textures.
3. Name, logo, colours, menus. *Needs: the tournament's name and logo.*
4. Fighters, one at a time: model, portrait, animations, three laws, ultimate, special move. *Needs: photos, name, department and superpowers of each.*
5. Arenas, one per location. *Needs: campus photos.*
6. Remove the scientists, their arenas and the old story film.
7. Balance (every fighter wins 40 to 60%), phones, 60 FPS check, two-player test on the campus network.

## Needed for each fighter
- Name, department, and how they want to be shown on screen
- A clear front photo and, if possible, a side and a full-length one
- Superpowers: three normal ones, one ultimate, one special
- Their consent to appear in a public game

Two-player matching on the website needs a free Upstash Redis database: set `KV_REST_API_URL` and `KV_REST_API_TOKEN` on the Static Web App. Until then the site is solo only.
