"use client";

import type { Achievement } from "@/lib/types";
import { Gallery } from "./Gallery";
import { Medal } from "./Medal";
import { RichText } from "./RichText";
import { Sheet } from "./Sheet";

export function AchievementDetail({
  achievement: a,
  onClose,
}: {
  achievement: Achievement;
  onClose: () => void;
}) {
  const headingId = `achievement-${a.slug}`;
  const facts = [a.title, a.year, a.context].filter(Boolean);

  return (
    <Sheet variant="card" title="Achievement" labelledBy={headingId} onClose={onClose}>
      <div className="px-6 pb-12 pt-4 sm:px-10">
        <Medal rank={a.rank} tone={a.tone} size={132} />
        <h2 id={headingId} className="display mt-8 text-3xl md:text-4xl">
          {a.organizer}
        </h2>
        <p className="mt-2 text-lg text-muted">{facts.join(", ")}</p>
        {a.story ? <RichText source={a.story} className="mt-7" /> : null}
        {a.photos.length ? (
          <div className="mt-9">
            <Gallery photos={a.photos} rowHeight={280} />
          </div>
        ) : null}
      </div>
    </Sheet>
  );
}
