"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { useCalm } from "@/lib/motion";

// The total, set huge. Its zero is a gold ring that rolls into place as the
// section scrolls up; the rest is already there, so nothing waits on it.
export function AwardCount({ count }: { count: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.55"] });
  const roll = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const x = useTransform(roll, [0, 1], ["190%", "0%"]);
  // Distance over circumference, so it rolls instead of sliding.
  const rotate = useTransform(roll, [0, 1], [(190 / (100 * Math.PI)) * 360, 0]);
  const plus = useTransform(roll, [0.72, 1], [0, 1]);

  return (
    <div ref={ref} className="mt-12 text-center md:mt-16">
      <p>
        <span className="sr-only">{count} awards and finalist places</span>
        <span
          aria-hidden="true"
          className="inline-flex items-center font-display font-extrabold leading-[0.8] tracking-[-0.05em] [font-size:clamp(9.5rem,34vw,27rem)]"
        >
          {[...count].map((char, i) =>
            char === "0" ? (
              <motion.span key={i} style={calm ? { x: 0, rotate: 0 } : { x, rotate }} className="fx ring-zero" />
            ) : char === "+" ? (
              <motion.span key={i} style={calm ? { opacity: 1, scale: 1 } : { opacity: plus, scale: plus }} className="fx inline-block">
                +
              </motion.span>
            ) : (
              <span key={i}>{char}</span>
            )
          )}
        </span>
        <span aria-hidden="true" className="display mt-6 block text-3xl md:mt-8 md:text-6xl">
          awards and finalist places
        </span>
      </p>
    </div>
  );
}
