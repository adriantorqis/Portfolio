"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { awardRank } from "@/lib/achievement-tone";
import type { Project } from "@/lib/types";
import { CoverArt } from "./CoverArt";
import { Medal } from "./Medal";

// The featured project gets the whole screen. While it's pinned, scrolling
// opens the frame to the edges, brings the screens up one after another, and
// on narrow screens walks along the row.
export function FeatureScene({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (origin: DOMRect | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const { scrollYProgress: pinned } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const inset = useTransform(enter, [0.35, 1], [9, 0]);
  const radius = useTransform(enter, [0.35, 1], [56, 0]);
  const clipPath = useMotionTemplate`inset(0% ${inset}% 0% ${inset}% round ${radius}px)`;
  const titleY = useTransform(enter, [0.4, 1], [90, 0]);

  const walk = useTransform(pinned, [0.4, 0.92], [0, 1]);
  const x = useMotionTemplate`calc(${walk} * min(0px, 100vw - 100% - 2.5rem))`;

  const tint = project.tint ?? "#8fa8d8";
  const rank = awardRank(project.award);

  return (
    <div ref={ref} className="relative h-[230svh] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh min-h-[38rem] overflow-hidden motion-reduce:static">
        <motion.div
          ref={frameRef}
          className="fx flex h-full flex-col"
          style={{
            background: `linear-gradient(180deg, color-mix(in srgb, ${tint} 46%, white), color-mix(in srgb, ${tint} 14%, white) 62%, white)`,
            clipPath,
          }}
        >
          <motion.div
            className="fx wrap pt-[calc(var(--nav-h)+4.5svh)] text-center"
            style={{ y: titleY }}
          >
            <h3 className="display text-6xl md:text-[min(6rem,12svh)] md:leading-none">{project.title}</h3>
            {project.subtitle ? (
              <p className="display mx-auto mt-2 max-w-xl text-xl font-semibold tracking-[-0.025em] text-ink/75 md:mt-3 md:text-2xl">
                {project.subtitle}
              </p>
            ) : null}
            <div className="mt-4 flex flex-col items-center justify-center gap-x-5 gap-y-3 md:mt-5 md:flex-row">
              <button
                type="button"
                className="btn"
                onClick={() => onOpen(frameRef.current?.getBoundingClientRect() ?? null)}
              >
                Explore {project.title}
              </button>
              {project.award && rank ? (
                <p className="flex items-center gap-2.5 text-left text-sm text-ink/75">
                  <Medal rank={rank} size={36} />
                  {project.award.replace(" — ", ", ")}
                </p>
              ) : null}
            </div>
          </motion.div>

          {project.scene.length ? (
            <div className="mt-auto flex min-h-0 flex-1 items-end pb-[3.5svh] pt-6 [justify-content:safe_center] motion-reduce:overflow-x-auto">
              <motion.ul
                className="fx flex h-full w-max shrink-0 items-end gap-5 px-5 md:gap-[min(3.2vw,3rem)]"
                style={{ x }}
              >
                {project.scene.map((shot, i) => (
                  <Screen key={shot.image} shot={shot} index={i} progress={pinned} />
                ))}
              </motion.ul>
            </div>
          ) : (
            <div className="mx-auto mt-auto w-full max-w-5xl">
              <CoverArt project={project} sizes="(min-width: 1024px) 1024px, 100vw" />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function Screen({
  shot,
  index,
  progress,
}: {
  shot: Project["scene"][number];
  index: number;
  progress: MotionValue<number>;
}) {
  // The first screens are already part-way up when the scene pins, so there
  // is something to look at before any scrolling happens.
  const start = index * 0.05;
  const end = 0.24 + index * 0.06;
  const y = useTransform(progress, [start, end], [`${8 + index * 15}%`, "0%"]);
  const rotate = useTransform(progress, [start, end], [index % 2 ? 5 : -5, 0]);
  const label = useTransform(progress, [end - 0.04, end + 0.05], [0, 1]);

  return (
    <motion.li
      className="fx flex h-full flex-col items-center justify-end"
      style={{ y, rotate }}
    >
      <motion.p
        className="fx pb-3 text-[0.9375rem] font-semibold tracking-[-0.015em] text-ink/80"
        style={{ opacity: label }}
      >
        {shot.label}
      </motion.p>
      <div className="relative aspect-[0.478] h-[calc(100%-2.25rem)] max-h-[33rem] drop-shadow-[0_24px_28px_rgb(20_40_90/0.22)]">
        <Image src={shot.image} alt={`${shot.label} screen`} fill sizes="260px" draggable={false} className="object-contain" />
      </div>
    </motion.li>
  );
}
