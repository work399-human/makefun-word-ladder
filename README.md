# makefun-word-ladder

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/work399-human/makefun-word-ladder/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/work399-human/makefun-word-ladder/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**LADDER UP!** — the one-letter word ladder game. Climb from the bottom word to the top word by changing exactly one letter at a time: CAT → COT → COG → DOG. Every climb scores and adds time; gold rungs force your word to hold a letter from the target, so you are always steering toward the goal. Levels grow from 3-letter to 4-letter words and longer climbs, with streak multipliers and a time bonus for clearing a level.

## Rules

- You stand on a word. Type a word that differs from it by **exactly one letter** and press Enter (or tap CLIMB).
- The word must be a real word from the game's list — anything else shakes and costs 1 second.
- **Gold rungs** (gold tiles) demand your word also contains the gold letter shown. Gold climbs pay +25.
- Each climb scores 10 points (more on a streak: ×1.5, ×2, ×2.5…) and adds 2 seconds to the clock.
- Reach the target word before the 60-second clock runs out to clear the level; the leftover time pays a bonus of 2 points a second.
- Run out of time and the climb ends. Your best score is kept on your machine.

## Controls

- Keyboard: type the word, **Enter** to climb, **R** to restart, **M** to mute.
- Mouse / touch: the on-screen letter keyboard, the CLIMB button, and the big buttons.
- Sound is tiny WebAudio blips — no audio files, no network, nothing to install.

## The wordplay at its heart

A word ladder (Lewis Carroll's old puzzle) turned into an arcade climb: the one-letter rule makes every move a small act of spelling — you are not guessing a hidden word, you are *building a bridge* between two words, one letter at a time, and the gold rungs make you plan two moves ahead. Short words keep it fast; the ladder keeps it tense.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 and play. Or open `game/index.html` directly in a desktop browser — the game is plain static files with no network requests.

## Hand it in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json` there. Screenshots live in `screenshots/` (start, play, level clear), taken from the game's own `?shot=` poses.

## Files

- `main.ts` — the entry program: copies the game and writes the dossier.
- `game/index.html` — the page: HUD, ladder, input, keyboard, screens.
- `game/style.css` — the look: warm paper, ink, gold.
- `game/game.js` — state, timer, scoring, sounds, screens, shot poses.
- `game/ladder.js` — neighbours, shortest paths, level picks, gold rungs, guess checks.
- `game/words.js` — the hand-picked word lists (194 three-letter, 532 four-letter).
- `serve.ts` — a tiny static server for local play.
- `shots.json` — the three screenshot poses.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

---

<sub>Entered on [make.fun](https://make.fun/?ref=hkg9x24b&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
