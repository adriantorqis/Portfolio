import { toneFor } from "@/lib/achievement-tone";
import type { Achievement } from "@/lib/types";

// The placement, struck as a medal. "Top 5%" breaks onto two lines; longer
// text shrinks to stay inside the inner disc.
export function Medal({
  rank,
  tone,
  size,
  className = "",
}: Pick<Achievement, "rank" | "tone"> & { size: number; className?: string }) {
  const [hi, lo] = toneFor({ rank, tone });
  const lines = rank.split(" ");
  const longest = Math.max(...lines.map((l) => l.length));
  const scale = lines.length > 1 ? 0.25 : longest > 3 ? 0.27 : 0.34;

  return (
    <span
      className={`medal ${className}`}
      style={
        { width: size, height: size, fontSize: size * scale, "--hi": hi, "--lo": lo } as React.CSSProperties
      }
    >
      <span>
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
    </span>
  );
}
