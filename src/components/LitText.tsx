"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

// Words come up from grey to full ink as they're scrolled through, at the
// reader's own pace. **Marked** words land in the accent colour.
export function LitText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  const words = text.split(/(\*\*[^*]+\*\*)/g).flatMap((part) => {
    const marked = part.startsWith("**") && part.endsWith("**") && part.length > 4;
    return (marked ? part.slice(2, -2) : part)
      .split(/(\s+)/)
      .filter(Boolean)
      .map((word) => ({ word, marked }));
  });

  return (
    <p ref={ref} className={className}>
      {words.map(({ word, marked }, i) =>
        /^\s+$/.test(word) ? (
          " "
        ) : (
          <Word key={i} at={i / words.length} progress={scrollYProgress} marked={marked}>
            {word}
          </Word>
        )
      )}
    </p>
  );
}

function Word({
  children,
  at,
  progress,
  marked,
}: {
  children: string;
  at: number;
  progress: MotionValue<number>;
  marked: boolean;
}) {
  const opacity = useTransform(progress, [at * 0.92, at * 0.92 + 0.08], [0.18, 1]);
  return (
    <motion.span className={`fx ${marked ? "text-accent" : ""}`} style={{ opacity }}>
      {children}
    </motion.span>
  );
}
