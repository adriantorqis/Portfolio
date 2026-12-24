"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Icon } from "./Icon";
import { Medal } from "./Medal";
import { RollingWord } from "./RollingWord";

// "Meet" stands behind the portrait and the name answers it beside (on phones,
// below) the photo. Everything is sized from --pw (the portrait's width) and
// --base (the room kept under it for text), so the overlap holds at any screen
// shape. As you scroll the word sinks behind the portrait.
export function Hero({
  name,
  keywords,
  tagline,
  portrait,
  awards,
  wins,
  resumeUrl,
}: {
  name: string;
  keywords: string[];
  tagline: string;
  portrait: string | null;
  awards: string;
  wins: number;
  resumeUrl: string | null;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "85%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex h-svh min-h-[40rem] flex-col overflow-hidden bg-gradient-to-b from-white to-surface [--base:17.5rem] [--pw:min(108vw,calc((100svh-var(--base)-var(--nav-h)-30vw)*1.25))] lg:[--base:0rem] lg:[--pw:min(41vw,66svh)] max-lg:[@media(min-height:760px)]:[--base:21.5rem]"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: nameY }}
        className="fx absolute inset-x-0 bottom-[calc(var(--base)+var(--pw)*0.77)] text-center"
      >
        <span
          className="rise block whitespace-nowrap pr-[0.09em] font-display font-extrabold leading-[0.78] tracking-[-0.055em] text-action [font-size:min(39vw,46svh)] lg:[font-size:min(35vw,53svh)]"
          style={{ "--rise": "55%", "--rise-from": 1 } as React.CSSProperties}
        >
          Meet
        </span>
      </motion.div>

      {portrait ? (
        <motion.div
          style={{ scale: portraitScale }}
          className="fx absolute bottom-[var(--base)] left-1/2 aspect-[1.13] w-[var(--pw)] origin-bottom -translate-x-1/2"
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
        className="fx wrap relative flex flex-1 flex-col max-lg:mt-auto max-lg:h-[var(--base)] max-lg:flex-none pt-6 lg:flex-row lg:items-end lg:justify-between lg:pb-8 xl:pb-16"
      >
        <div
          className="rise mx-auto max-w-md text-center lg:mx-0 lg:max-w-[17rem] lg:text-left"
          style={{ animationDelay: "0.2s" }}
        >
          <h1 className="display text-[2.25rem] leading-[1.08] xl:text-[2.5rem]">
            <span className="sr-only">
              Meet {name}
              {keywords[0] ? `. The ${keywords[0]}.` : ""}
            </span>
            <span aria-hidden="true">
              {name}
              {keywords.length ? "." : ""}
              {keywords.length ? <RollingWord lead="The" words={keywords} className="justify-center text-action lg:justify-start" /> : null}
            </span>
          </h1>
          <p className="mt-3 text-balance text-lg leading-snug text-ink/75">{tagline}</p>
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
            className="rise group mx-auto mt-5 hidden items-center gap-3 lg:mx-0 lg:mt-0 lg:flex lg:max-w-[15rem] lg:flex-col lg:items-end lg:gap-0 lg:text-right [@media(min-height:760px)]:flex"
            style={{ animationDelay: "0.3s" }}
          >
            <span className="flex -space-x-4 lg:-space-x-5">
              {Array.from({ length: Math.min(wins, 5) }, (_, i) => (
                <Medal key={i} rank="1st" size={60} className="max-lg:![font-size:15px] max-lg:![height:44px] max-lg:![width:44px]" />
              ))}
            </span>
            <span className="text-left lg:text-right">
              <span className="display block text-xl lg:mt-4 lg:text-4xl">{awards} awards</span>
              <span className="link inline-flex items-center gap-0.5 group-hover:underline lg:mt-1.5">
                See them all <Icon name="right" size={15} />
              </span>
            </span>
          </a>
        ) : null}
      </motion.div>
    </section>
  );
}
