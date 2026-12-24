"use client";

import { AnimatePresence } from "motion/react";
import { useRef, useState } from "react";
import { plainSummary } from "@/lib/rich-text";
import { awardRank } from "@/lib/achievement-tone";
import type { Project, Tool } from "@/lib/types";
import { CoverArt, tintWash } from "./CoverArt";
import { FeatureScene } from "./FeatureScene";
import { Icon } from "./Icon";
import { Medal } from "./Medal";
import { ProjectDetail } from "./ProjectDetail";
import { Reveal } from "./Reveal";

type Open = { project: Project; origin: DOMRect | null };

// Keeps the small tiles in full rows whatever their number: on a 6-column
// grid most take a third, and the first two or four take a half when the
// count doesn't divide by three.
function smallSpan(i: number, count: number) {
  const tablet = count % 2 === 1 && i === count - 1 ? "sm:col-span-2" : "";
  if (count === 1) return `${tablet} lg:col-span-6`;
  const halves = [0, 4, 2][count % 3];
  return `${tablet} ${i < halves ? "lg:col-span-3" : "lg:col-span-2"}`;
}

// Three sizes, decided by the content: the featured project is a scene,
// award-winners are large tiles, everything else is a standard tile.
export function Work({ projects, tools }: { projects: Project[]; tools: Tool[] }) {
  const [open, setOpen] = useState<Open | null>(null);

  const featured = projects.find((p) => p.featured) ?? null;
  const rest = projects.filter((p) => p !== featured);
  const awarded = rest.filter((p) => p.award);
  const others = rest.filter((p) => !p.award);

  return (
    <>
      {featured ? (
        <FeatureScene project={featured} onOpen={(origin) => setOpen({ project: featured, origin })} />
      ) : null}

      <div className="wrap pb-24 pt-20 md:pb-36 md:pt-28">
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
          {awarded.map((project, i) => (
            <Reveal
              as="li"
              key={project.slug}
              delay={i > 0 && i % 2 === 0 ? 80 : 0}
              className={awarded.length % 2 === 1 && i === 0 ? "md:col-span-2" : ""}
            >
              <LargeTile
                project={project}
                wide={awarded.length % 2 === 1 && i === 0}
                onOpen={(origin) => setOpen({ project, origin })}
              />
            </Reveal>
          ))}
        </ul>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 md:mt-5 md:gap-5 lg:grid-cols-6">
          {others.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={(i % 3) * 70} className={smallSpan(i, others.length)}>
              <SmallTile project={project} onOpen={(origin) => setOpen({ project, origin })} />
            </Reveal>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {open ? (
          <ProjectDetail
            key={open.project.slug}
            project={open.project}
            origin={open.origin}
            tools={tools}
            onClose={() => setOpen(null)}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

function LargeTile({
  project,
  wide,
  onOpen,
}: {
  project: Project;
  wide: boolean;
  onOpen: (origin: DOMRect | null) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const rank = awardRank(project.award);

  return (
    <article ref={ref} className="tile flex h-full flex-col bg-white">
      <div
        className={`flex-1 px-6 pb-10 pt-10 text-center ${wide ? "md:pt-14" : "md:px-10 md:pt-12"}`}
        style={tintWash(project)}
      >
        <h3 className={`display ${wide ? "text-5xl md:text-7xl" : "text-4xl md:text-5xl"}`}>
          <button
            type="button"
            className="tile-hit"
            onClick={() => onOpen(ref.current?.getBoundingClientRect() ?? null)}
          >
            {project.title}
          </button>
        </h3>
        {project.subtitle ? (
          <p className={`mx-auto mt-2 max-w-md text-pretty text-ink/75 ${wide ? "text-xl md:text-2xl" : "text-lg md:text-xl"}`}>
            {project.subtitle}
          </p>
        ) : null}
        {project.award && rank ? (
          <p className="mx-auto mt-5 flex max-w-sm items-center justify-center gap-2.5 text-left text-sm text-ink/75">
            <Medal rank={rank} size={38} />
            {project.award.replace(" — ", ", ")}
          </p>
        ) : null}
        {project.skills.length ? (
          <p className="mx-auto mt-4 max-w-md text-balance text-sm text-ink/70">{project.skills.slice(0, 3).join(", ")}</p>
        ) : null}
      </div>
      <div className="art">
        <CoverArt
          project={project}
          sizes={wide ? "(min-width: 1216px) 1136px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          playTrigger="hover"
        />
      </div>
      <span className="plus absolute bottom-5 right-5 z-[1]">
        <Icon name="plus" />
      </span>
    </article>
  );
}

function SmallTile({ project, onOpen }: { project: Project; onOpen: (origin: DOMRect | null) => void }) {
  const ref = useRef<HTMLElement>(null);

  return (
    <article ref={ref} className="tile flex h-full flex-col bg-white">
      <div className="flex-1 px-6 pb-7 pt-7" style={tintWash(project, 34)}>
        <h3 className="display text-2xl">
          <button
            type="button"
            className="tile-hit"
            onClick={() => onOpen(ref.current?.getBoundingClientRect() ?? null)}
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-pretty leading-snug text-ink/70">
          {project.subtitle || plainSummary(project.description)}
        </p>
        {project.skills.length ? (
          <p className="mt-2 text-sm text-ink/70">{project.skills.slice(0, 2).join(", ")}</p>
        ) : null}
      </div>
      <div className="art">
        <CoverArt
          project={project}
          sizes="(min-width: 640px) 50vw, 100vw"
          playTrigger="hover"
        />
      </div>
      <span className="plus absolute bottom-4 right-4 z-[1]">
        <Icon name="plus" />
      </span>
    </article>
  );
}
