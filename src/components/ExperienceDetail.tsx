"use client";

import type { Experience } from "@/lib/types";
import { Gallery } from "./Gallery";
import { RichText } from "./RichText";
import { Sheet } from "./Sheet";

export function ExperienceDetail({ experience: exp, onClose }: { experience: Experience; onClose: () => void }) {
  const headingId = `experience-${exp.slug}`;

  return (
    <Sheet variant="card" title={exp.category} labelledBy={headingId} onClose={onClose}>
      <div className="px-6 pb-12 pt-4 sm:px-10">
        <h2 id={headingId} className="display text-3xl md:text-4xl">
          {exp.role}
        </h2>
        <p className="mt-2.5 text-lg">{exp.organization}</p>
        {exp.period ? <p className="mt-0.5 text-muted">{exp.period}</p> : null}

        {exp.photos.length ? (
          <div className="mt-8">
            <Gallery photos={exp.photos} rowHeight={250} />
          </div>
        ) : null}

        {exp.story ? <RichText source={exp.story} className="mt-8" /> : null}
        {exp.bullets.length ? (
          <RichText className="mt-6" source={exp.bullets.map((b) => `- ${b}`).join("\n")} />
        ) : null}

        {exp.highlights.length ? (
          <div className="mt-10">
            {exp.highlights_title ? <h3 className="display text-xl">{exp.highlights_title}</h3> : null}
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {exp.highlights.map((h) => (
                <li key={h} className="rounded-2xl bg-surface px-5 py-4 font-medium">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Sheet>
  );
}
