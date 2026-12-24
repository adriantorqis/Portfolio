"use client";

import { AnimatePresence, motion, useInView, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useCalm } from "@/lib/motion";

const WORD: Variants = {
  below: {},
  front: { transition: { staggerChildren: 0.022 } },
  above: { transition: { staggerChildren: 0.014 } },
};

// Each letter is a face on its own small drum: it turns up into view as the
// old one turns away over the top.
const LETTER: Variants = {
  below: { rotateX: -100, y: "0.55em", opacity: 0, filter: "blur(6px)" },
  front: {
    rotateX: 0,
    y: "0em",
    opacity: 1,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 0.5, bounce: 0.28, opacity: { duration: 0.16 }, filter: { duration: 0.22 } },
  },
  above: {
    rotateX: 100,
    y: "-0.55em",
    opacity: 0,
    filter: "blur(6px)",
    transition: { duration: 0.24, ease: [0.5, 0, 0.75, 0] },
  },
};

// "The innovator." with a new word each second. The lead word stays put (when
// centred, it slides to keep the pair balanced). It rests while off screen, and
// stays on the first word for anyone who has asked for less motion.
export function RollingWord({ lead, words, className }: { lead: string; words: string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const ghost = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  const calm = useCalm();
  const [index, setIndex] = useState(0);
  const rolling = visible && !calm && words.length > 1;
  const word = `${words[calm ? 0 : index]}.`;

  useEffect(() => {
    if (!rolling) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 1000);
    return () => clearInterval(timer);
  }, [rolling, words.length]);

  // The slot eases to each word's width, which is what moves the lead.
  useEffect(() => {
    if (slot.current && ghost.current) slot.current.style.width = `${ghost.current.offsetWidth}px`;
  }, [word]);

  return (
    <span ref={ref} className={`flex whitespace-nowrap ${className ?? ""}`}>
      <span className="mr-[0.24em]">{lead}</span>
      <span ref={slot} className="relative block transition-[width] duration-300 ease-out">
        <span ref={ghost} className="invisible inline-block">
          {word}
        </span>
        {calm ? (
          <span className="absolute left-0 top-0">{word}</span>
        ) : (
          <AnimatePresence initial={false}>
            <motion.span
              key={index}
              variants={WORD}
              initial="below"
              animate="front"
              exit="above"
              className="absolute left-0 top-0"
            >
              {[...word].map((letter, i) => (
                <motion.span
                  key={i}
                  variants={LETTER}
                  style={{ transformPerspective: 500, transformOrigin: "50% 50% -0.4em" }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
