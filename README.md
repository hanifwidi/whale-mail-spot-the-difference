# WHALE MAIL — Spot 49 Differences Across 6 Illustrated Sky Deliveries | Magnifier Lens, Flicker Compare & Timed Streaks

![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hanifwidi/whale-mail-spot-the-difference/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hanifwidi/whale-mail-spot-the-difference/reward.svg)

A flying postal whale delivers letters between floating islands — and every
postcard arrives with printing errors. Inspect the two editions side by side
and stamp every discrepancy with a postal cancellation mark before the clock
runs out.

Entry for the make.fun competition
[Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261215-0400).

## The game

- **6 illustrated deliveries** — Dawn Dock (7 differences), Cloud Relay (8),
  Moon Pier (9), Storm Sorting (8), Harbor Festival (8), Aurora Express (9):
  49 authored differences in all, each one a deliberate
  printing error hidden by design: color swaps, missing and extra props,
  moved sliders, resized medallions, flipped emblems, pattern changes,
  count changes, sign changes, a vanished shadow, a changed cutout shape,
  and a ribbon that crosses the wrong way.
- **Timed streaks** — consecutive clean finds score 100/120/140/160/180;
  a miss costs 3 seconds and breaks the streak; finishing a scene banks
  5 points per second left.
- **Magnifier lens + flicker compare** — hover either picture for a 2x brass
  magnifier; hold F and panel B blink-compares between the two printings so
  every difference pops.
- **2-step hints** — HINT (−5s) brackets the quadrant in both pictures;
  FOCUS (−8s more) narrows the same target with four amber indicators.
  An assisted find scores 50 and never advances the streak.
- **Keyboard + mouse** — click either picture, or move the inspection
  cursor with the arrow keys (Shift for fine steps), switch panels with
  A/B, stamp with Enter/Space, H for hints, P/Esc to pause (the pictures
  are masked while paused), M for sound, R to retry.
- **Original art and sound** — every scene is drawn in code on canvas
  (vintage travel-poster style), and every sound is synthesized with
  WebAudio: wooden stamps, glass hint tones, a postal fanfare. No assets,
  no network requests; the game plays offline from static files.

## Run it

```sh
node serve.ts        # serves game/ on http://localhost:8080
```

Then open the page in a desktop browser and press START DELIVERY.

## Layout

- `game/` — the playable game as static files (`game/index.html` plus the
  ES modules under `game/src/`, one clear job each: scene painters for the
  six deliveries, the 49 difference records, game state, renderer,
  hints, input, audio, screenshot staging, validation).
- `screenshots/` — 4 real renders of the game: cover, hint, pressure,
  victory.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to
  `/output` and writes the dossier with `vendor/makefun-game.ts`.
- `shots.json` — the screenshot scenes (`?shot=cover|hint|pressure|victory`).

## License

MIT — see [LICENSE](LICENSE).
