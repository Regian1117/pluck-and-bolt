# PLUCK & BOLT: Escape from Hearth Hollow

[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/Regian1117/pluck-and-bolt/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/Regian1117/pluck-and-bolt/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

A 100% original, zero-dependency offline HTML5 Canvas desktop escape roguelite built in the **Hand-Inked Autumn Storybook** style. Play as **Bramble** (or unlockable flock mates) bolting 750 meters from **Hearth Hollow Farmyard** to the **Freedom Porch** while outsmarting **Farmer Jed**, vaulting over `425°F` cast-iron ovens, dodging sweeping carving knives, hiding in cider barrels, managing your Noise/Stealth Meter, and tossing feather decoys.

## Controls
- **W A S D / Arrow Keys**: Move across the 2.5D corridor
- **Space**: Jump & hold to Flutter-Glide / Vault over `425°F` roasting ovens
- **Shift**: Sprint-bolt (consumes Feather Stamina; raises Noise Meter)
- **E**: Dive-hide inside cider barrels, hay bales, or spice sacks to break Farmer Jed's line of sight
- **Mouse Aim + Left Click**: Throw a fluttering Feather Decoy to lure Farmer Jed or deflect falling spice jars
- **1 / 2**: Resolve mid-run tactical decisions (`HIDE IN BARREL` vs `VAULT OVER OVEN`)
- **M**: Toggle procedural Web Audio banjo chase music & comic foley
- **R / Enter**: Quick restart or confirm

## Campaign Systems
- **5 Escalating Stages (0 -> 750m)**: Hearth Hollow Farmyard, Harvest Barn, Cider Cellar, Spice Pantry, and Roasting Kitchen -> Freedom Porch
- **4 Turkey Breeds**: Bramble, Pippin, Cinder, and Duchess with distinct speed, stamina, stealth, and flutter traits
- **Hideout Refit Shop & 18 Perks**: Pick 1 of 3 perks between stages with incoming **Dinner-Bell Crisis** previews (`OVEN PREHEAT 425°F`, `CARVING BLITZ`, `GRAVY SPILL`)
- **20 Comic Feats & Reconciled Scoring**: Live close-shave streak multiplier (`x2` to `x5`), per-stage telemetry chart, and exact arithmetic score ledger

## Local Development & Verification
Serve the offline game locally with Node 22:
```bash
node serve.ts
```
Then open `http://localhost:8080`. Deterministic screenshot views are configured in `shots.json` via `?shot=play-hero|title-campaign|hideout-refit|endgame-ledger&seed=1`.

Build the `/output` submission bundle locally:
```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
