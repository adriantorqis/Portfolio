"use client";

import Image from "next/image";
import { AnimatePresence } from "motion/react";
import { useState } from "react";
import type { Experience } from "@/lib/types";
import { ExperienceDetail } from "./ExperienceDetail";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Shelf } from "./Shelf";

// A category with more than this many entries becomes a feature: its first
// entry leads, the rest are cards to swipe through. Smaller categories sit
// side by side underneath.
const FEATURE_FROM = 5;

export function Experiences({ experiences }: { experiences: Experience[] }) {
  const [open, setOpen] = useState<Experience | null>(null);
  const groups = [...new Set(experiences.map((e) => e.category))].map((category) => ({
    category,
    items: experiences.filter((e) => e.category === category),
  }));
  const features = groups.filter((g) => g.items.length >= FEATURE_FROM);
  const columns = groups.filter((g) => g.items.length < FEATURE_FROM);

  return (
    <>
      {features.map(({ category, items: [lead, ...roles] }) => (
        <Reveal key={category} className="mb-14 overflow-hidden rounded-[1.75rem] bg-white pb-6 md:mb-20 md:rounded-[2.25rem] md:pb-9">
          <div className={lead.photos[0] ? "grid lg:grid-cols-[1fr_1.15fr]" : ""}>
            <div className="flex flex-col items-start p-6 pt-9 md:p-12">
              <h3 className="display text-5xl md:text-6xl">{category}</h3>
              <p className="mt-4 text-xl font-semibold tracking-[-0.02em]">{lead.role}</p>
              <p className="mt-0.5 text-muted">{lead.period}</p>
              <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-muted">{lead.summary}.</p>
              <button type="button" className="btn mt-7" onClick={() => setOpen(lead)}>
                Read the story
              </button>
            </div>
            {lead.photos[0] ? (
              <div className="relative min-h-60 lg:min-h-[26rem]">
                <Image
                  src={lead.photos[0].src}
                  alt={lead.photos[0].caption}
                  fill
                  sizes="(min-width: 1024px) 620px, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>

          <h4 className="display px-6 pb-5 pt-10 text-2xl md:px-12 md:pt-12">Roles along the way</h4>
          <Shelf
            label={`${category} roles`}
            className="gap-4 px-6 [scroll-padding-inline:1.5rem] md:px-12 md:[scroll-padding-inline:3rem]"
            controlsClassName="px-6 md:px-12"
          >
            {roles.map((exp) => (
              <li key={exp.slug} className="w-[17.5rem] shrink-0 snap-start md:w-[19rem]">
                <RoleCard exp={exp} onOpen={() => setOpen(exp)} />
              </li>
            ))}
          </Shelf>
        </Reveal>
      ))}

      <div className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {columns.map(({ category, items }, i) => (
          <Reveal key={category} delay={i * 80}>
            <h3 className="display text-2xl">{category}</h3>
            <ul className="mt-3">
              {items.map((exp) => (
                <li key={exp.slug} className="border-t border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(exp)}
                    className="group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left"
                  >
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold leading-snug tracking-[-0.02em]">
                        {exp.organization}
                      </span>
                      <span className="mt-0.5 block leading-snug">{exp.role}</span>
                      <span className="mt-2 block text-[0.9375rem] leading-snug text-muted">{exp.summary}</span>
                      {exp.period ? (
                        <span className="mt-2 block text-[0.9375rem] text-muted">{exp.period}</span>
                      ) : null}
                    </span>
                    <span className="mt-1 text-muted transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:text-ink">
                      <Icon name="right" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open ? <ExperienceDetail key={open.slug} experience={open} onClose={() => setOpen(null)} /> : null}
      </AnimatePresence>
    </>
  );
}

function RoleCard({ exp, onOpen }: { exp: Experience; onOpen: () => void }) {
  const photo = exp.photos[0];
  return (
    <article className="tile flex h-[20.5rem] flex-col bg-surface">
      {photo ? (
        <div className="relative h-[9.5rem] shrink-0 overflow-hidden">
          <Image src={photo.src} alt={photo.caption} fill sizes="304px" draggable={false} className="art object-cover" />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <h5 className={`display ${photo ? "text-xl" : "text-[1.75rem]"}`}>
          <button type="button" className="tile-hit" onClick={onOpen}>
            {exp.organization.replace(/^HIMSISFO · |\s*HIMSISFO\s*/g, " ").trim()}
          </button>
        </h5>
        <p className={`mt-1.5 leading-snug ${photo ? "" : "text-lg"}`}>{exp.role}</p>
        {photo ? null : <p className="mt-3 text-[0.9375rem] leading-snug text-muted">{exp.summary}</p>}
        <div className="mt-auto flex items-end justify-between">
          <span className="text-[0.9375rem] text-muted">{exp.period}</span>
          <span className="plus">
            <Icon name="plus" />
          </span>
        </div>
      </div>
    </article>
  );
}
