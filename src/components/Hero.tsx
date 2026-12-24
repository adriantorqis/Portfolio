"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Icon } from "./Icon";
import { Medal } from "./Medal";

// The name stands behind the portrait. Everything is sized from --pw (the
// portrait's width) so the overlap holds at any screen shape, and as you
// scroll the name sinks behind him while he rises.
export function Hero({
  name,
  tagline,
  portrait,
  wins,
  resumeUrl,
}: {
  name: string;
  tagline: string;
  portrait: string | null;
  wins: number;
  resumeUrl: string | null;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "85%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-svh min-h-[40rem] flex-col overflow-hidden bg-gradient-to-b from-white to-surface [--pw:min(112vw,62svh)] lg:[--pw:min(41vw,66svh)]"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: nameY }}
        className="fx absolute inset-x-0 bottom-[calc(var(--pw)*0.77)] text-center"
      >
        <span
          className="rise block whitespace-nowrap font-display font-extrabold leading-[0.78] tracking-[-0.055em] text-action [font-size:min(31vw,46svh)]"
          style={{ "--rise": "55%", "--rise-from": 1 } as React.CSSProperties}
        >
          {name}
        </span>
      </motion.div>

      {portrait ? (
        <motion.div
          style={{ scale: portraitScale }}
          className="fx absolute bottom-0 left-1/2 aspect-[1.13] w-[var(--pw)] origin-bottom -translate-x-1/2"
        >
          <div
            className="rise relative h-full w-full"
            style={{ "--rise": "40px", "--rise-from": 1 } as React.CSSProperties}
          >
            <Image
              src={portrait}
              alt={`Portrait of ${name}`}
              fill
              preload
              sizes="(min-width: 1024px) 40vw, 112vw"
              draggable={false}
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      ) : null}

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="fx wrap relative flex flex-1 flex-col pt-[calc(var(--nav-h)+4svh)] lg:flex-row lg:items-end lg:justify-between lg:pb-16"
      >
        <div
          className="rise mx-auto max-w-md text-center lg:mx-0 lg:max-w-[15.5rem] lg:text-left xl:max-w-[17rem]"
          style={{ animationDelay: "0.2s" }}
        >
          <h1 className="display text-[1.625rem] leading-[1.15] xl:text-[1.75rem]">
            <span className="sr-only">{name}. </span>
            {tagline}
          </h1>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5 lg:mt-7 lg:justify-start">
            <a href="#work" className="btn">
              See the work
            </a>
            {resumeUrl ? (
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="btn btn-quiet">
                Résumé
              </a>
            ) : null}
          </div>
        </div>

        {wins > 0 ? (
          <a
            href="#achievements"
            // On phones it only appears when the screen is tall enough to spare the room.
            className="rise group mx-auto mt-[4svh] hidden items-center gap-3 lg:mx-0 lg:mt-0 lg:flex lg:max-w-[15rem] lg:flex-col lg:items-end lg:gap-0 lg:text-right [@media(min-height:760px)]:flex"
            style={{ animationDelay: "0.3s" }}
          >
            <span className="flex -space-x-4 lg:-space-x-5">
              {Array.from({ length: Math.min(wins, 5) }, (_, i) => (
                <Medal key={i} rank="1st" size={60} className="max-lg:![font-size:15px] max-lg:![height:44px] max-lg:![width:44px]" />
              ))}
            </span>
            <span className="display text-lg lg:mt-4 lg:text-xl">
              {wins} first-place {wins === 1 ? "win" : "wins"}
            </span>
            <span className="link mt-1.5 hidden lg:inline-flex items-center gap-0.5 group-hover:underline">
              See them all <Icon name="right" size={15} />
            </span>
          </a>
        ) : null}
      </motion.div>
    </section>
  );
}
