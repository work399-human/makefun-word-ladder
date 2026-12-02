// LADDER UP! — ladder maths: neighbours, shortest paths, level picks.
// Pure functions over a word set. No DOM, no randomness of its own: the
// caller passes its own seeded random, so tests and screenshots are exact.
import { letterDistance, wordSet } from './words.js';

/** Every word one letter away from `word` that is in the set. */
export function neighbours(word, set) {
  const out = [];
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let i = 0; i < word.length; i++) {
    for (const ch of letters) {
      if (ch === word[i]) continue;
      const cand = word.slice(0, i) + ch + word.slice(i + 1);
      if (set.has(cand)) out.push(cand);
    }
  }
  out.sort();
  return out;
}

/** Shortest one-letter path from `from` to `to`, or null when unreachable. */
export function shortestPath(from, to, set) {
  if (from === to) return [from];
  if (!set.has(from) || !set.has(to)) return null;
  const prev = new Map([[from, null]]);
  const queue = [from];
  while (queue.length > 0) {
    const cur = queue.shift();
    for (const nb of neighbours(cur, set)) {
      if (prev.has(nb)) continue;
      prev.set(nb, cur);
      if (nb === to) {
        const path = [to];
        let node = cur;
        while (node !== null) {
          path.unshift(node);
          node = prev.get(node);
        }
        return path;
      }
      queue.push(nb);
    }
  }
  return null;
}

/** A tiny seeded random (mulberry32) so a level is replayable from its seed. */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Pick a level: a start word, a target word and the shortest path between
 * them. `want` is the number of rungs to climb (path length - 1).
 * Tries seeded pairs until one lands exactly on `want` rungs; falls back to
 * the closest path it found, so a level always exists.
 */
export function pickLevel(len, want, seed) {
  const set = wordSet(len);
  const words = [...set];
  const rnd = seededRandom(seed);
  let best = null;
  for (let tries = 0; tries < 400; tries++) {
    const from = words[Math.floor(rnd() * words.length)];
    const to = words[Math.floor(rnd() * words.length)];
    if (from === to) continue;
    const path = shortestPath(from, to, set);
    if (!path) continue;
    const rungs = path.length - 1;
    if (rungs === want) return { start: from, target: to, path, rungs };
    if (!best || Math.abs(rungs - want) < Math.abs(best.rungs - want)) {
      best = { start: from, target: to, path, rungs };
    }
  }
  return best;
}

/**
 * Golden rungs: pick which rungs of a climb demand a golden letter.
 * The middle rungs are gold, never the first or the last, and the letter is
 * one the target word holds, so the player is always steered toward the goal.
 */
export function goldenRungs(path, seed) {
  const rnd = seededRandom(seed ^ 0x9e3779b9);
  const gold = new Map();
  const target = path[path.length - 1];
  for (let i = 1; i < path.length - 1; i++) {
    if (rnd() < 0.5) {
      const letter = target[Math.floor(rnd() * target.length)];
      gold.set(i, letter);
    }
  }
  return gold;
}

/** Is `guess` a legal next step from `current`? Returns why not, or null. */
export function checkGuess(guess, current, set, mustContain) {
  const g = String(guess).toUpperCase();
  if (g.length !== current.length) return `must be ${current.length} letters`;
  if (g === current) return 'that is the word you stand on';
  if (!set.has(g)) return 'not in the word list';
  if (letterDistance(g, current) !== 1) return 'change exactly ONE letter';
  if (mustContain && !g.includes(mustContain)) {
    return `gold rung: your word must hold ${mustContain}`;
  }
  return null;
}
