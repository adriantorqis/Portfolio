"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/lib/types";
import { Lightbox } from "./Gallery";
import { Shelf } from "./Shelf";

// Edge to edge, one shared height, every photo in its own proportions. The
// first photo lines up with the page's content column.
export function PhotoStrip({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  if (photos.length === 0) return null;

  return (
    <>
      <Shelf
        label="Photos"
        className="gap-4 [--gutter:max(1.25rem,calc((100vw-76rem)/2+2.5rem))] [padding-inline:var(--gutter)] [scroll-padding-inline:var(--gutter)] md:gap-5"
        controlsClassName="wrap"
      >
        {photos.map((photo, i) => (
          <li key={photo.src} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`View ${photo.caption || `photo ${i + 1}`}`}
              className="tile block h-[min(58svh,20rem)] max-w-[86vw] cursor-zoom-in bg-surface md:h-[min(62svh,30rem)]"
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="(min-width: 768px) 850px, 86vw"
                draggable={false}
                className="art object-cover"
              />
            </button>
            {photo.caption ? <p className="mt-3 text-[0.9375rem] text-muted">{photo.caption}</p> : null}
          </li>
        ))}
      </Shelf>
      <Lightbox photos={photos} index={open} onIndex={setOpen} />
    </>
  );
}
