import type { Achievement } from "./types";

// Each placement gets its own metal/colour: [highlight, shade].
const TONES = {
  gold: ["#f5c84b", "#b57a10"],
  silver: ["#cfd6e0", "#76818f"],
  bronze: ["#e39a66", "#96502a"],
  teal: ["#5fd0ba", "#1d7a6e"],
  violet: ["#a999ff", "#5341c2"],
} as const;

// Works on a bare rank ("1st") or a project's award line ("1st Place — …").
export function toneFor({ rank, tone }: Pick<Achievement, "rank" | "tone">): readonly [string, string] {
  if (tone) return TONES[tone];
  const r = rank.trim().toLowerCase();
  if (r.startsWith("1st")) return TONES.gold;
  if (r.startsWith("2nd")) return TONES.silver;
  if (/^(3rd|4th)/.test(r)) return TONES.bronze;
  if (r.includes("%")) return TONES.teal;
  return TONES.violet;
}

// What to strike on the medal from an award line: "1st Place — …" gives
// "1st", "Top 6 Finalist — …" gives "Top 6".
export function awardRank(award: string | null): string | null {
  return award?.match(/^(?:top\s+)?\S+/i)?.[0] ?? null;
}
