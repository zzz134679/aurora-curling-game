# AURORA CURLING 极光冰壶 — Sweep the Aurora, Bend the Stone: Drag-Throw, Aurora Sweeping, AI Rivals, 3 Ends

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/zzz134679/aurora-curling-game/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/zzz134679/aurora-curling-game/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

An original curling game for the make.fun bounty
[Make the best curling game](https://make.fun/bounty/best-curling-game-20261228-2125).

## The idea: sweeping paints an aurora that bends the stone

In real curling, sweeping only melts the ice a little. Here, sweeping
paints a glowing **aurora ribbon** on the sheet — and the stone rides
it. Sweep on one side and the ribbon **bends the stone's path** toward
that side while carrying it farther, so a throw that looked short and
wide can be swept home into the button. The ribbon stays glowing on
the ice behind the stone, so every shot writes its own light trail
across the sheet.

You open already on the hack, stone in hand, dashed line to the house:
drag back, release, and sweep your first stone in inside ten seconds.

- **Real curling structure** — you and an AI rival alternate throws,
  4 stones each per end, 3 ends, hammer alternates, only the closest
  team scores and counts every stone nearer than the rival's best
- **Guards, draws and takeouts** — circle physics with spin curl,
  elastic collisions, stones knocked out of the house or off the sheet
- **Aurora sweeping as the skill** — sweep hard to carry, sweep one
  side to bend; Q/E sets curl before the throw
- **Rising rivals** — beat one AI curler and the next throws truer,
  guards smarter and takes out harder
- Glossy pebbled ice with reflections, granite stones with coloured
  handles, arena crowd under an aurora sky, ice spray and sparkle
  particles, synthesized WebAudio (slide rumble, stone clack, sweep
  whoosh, score chime), confetti settlement with a match rating
- Keyboard, mouse and touch; **zero network requests**, plays offline
  from static files

## Controls

Drag back from the stone and release to throw · sweep by moving the
mouse or finger side to side ahead of the sliding stone, or hold
`Space` / the SWEEP button · `Q` / `E` set curl · `P` pause ·
`R` restart · `M` mute.

## Play

Serve `game/` with any static server and open it in a desktop browser:

```sh
python3 -m http.server -d game 8142
# open http://localhost:8142/
```

## Layout

- `game/` — the playable game (one self-contained `index.html`)
- `screenshots/` — 4 real browser renders: sweeping an aurora ribbon
  into the house (cover), aiming the first throw, a takeout with ice
  spray, and the match settlement
- `main.ts` — Node 22 entry program: validates the hand-in, copies
  `game/` and `screenshots/` to `/output` and writes `dossier.json`
  via `vendor/makefun-game.ts`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `LICENSE` — MIT
