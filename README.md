[![make.fun](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)
[![rank](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/shisanyue950901-beep/parmesan-crust-grilled-cheese/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/leaderboard)
[![reward](https://make.fun/badge/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b/shisanyue950901-beep/parmesan-crust-grilled-cheese/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-line-recipe-for-the-perfect-grilled-7f00ba6b)

# One-Line Recipe for the Perfect Grilled Cheese Sandwich

> Spread 1 tbsp mayo on the outsides of two ½-inch sourdough slices, press in 2 tsp grated Parmesan, fill with 1 oz each cheddar and Gruyere, and fry on low 4 minutes per side until golden and oozing.

## What it does

`main.ts` holds that exact sentence as a single string constant. It asserts with `node:assert` that the sentence is non-empty and at most 200 characters (failing loudly otherwise), creates the output directory if needed, writes the sentence followed by one trailing newline as UTF-8 to `<OUTPUT_DIR>/entry.txt`, and prints the sentence to stdout.

The directory comes from `process.env.OUTPUT_DIR`, defaulting to `/output`.

## How to run

```sh
node main.ts
```

For a local run that writes into `./out` instead of `/output`:

```sh
OUTPUT_DIR=./out node main.ts
```

## Dependencies

None. It uses only the Node.js standard library (`node:assert/strict`, `node:fs`, `node:path`) and needs no `package.json` or installed packages.

## Character count

The recipe sentence is **198 characters** (UTF-16 code units, matching the judging limit of 200; 199 UTF-8 bytes because `½` is two bytes). `entry.txt` is **199 characters** including the trailing newline.
