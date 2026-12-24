"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SPRING, useCalm } from "@/lib/motion";
import type { Photo } from "@/lib/types";
import { Icon } from "./Icon";

// A justified gallery: every image keeps its real shape, images in a row
// share one height, and each row spans the full width, whatever mix of
// wide composites, phone screenshots and photos is in the folder.
//
// Pure CSS, no measuring: each item's flex-grow AND flex-basis are
// proportional to its aspect ratio, so when a row stretches to fill the
// width every item grows by the same factor and the heights stay equal.
// The trailing filler soaks up the leftover space on the last row so a
// lone final image isn't blown up to full width.
export function Gallery({
  photos,
  rowHeight = 240,
}: {
  photos: Photo[];
  // Target height of a row before it stretches to fill the width.
  rowHeight?: number;
}) {
  const [open, setOpen] = useState<number | null>(null);
  if (photos.length === 0) return null;

  return (
    <>
      <div
        className="gallery flex flex-wrap gap-3"
        style={{ "--row-h-desktop": `${rowHeight}px` } as React.CSSProperties}
      >
        {photos.map((photo, i) => {
          const ratio = photo.width / photo.height;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={photo.caption ? `View ${photo.caption}` : `View image ${i + 1}`}
              className="group/photo relative min-w-0 max-w-full cursor-zoom-in overflow-hidden rounded-2xl bg-surface"
              style={{
                flexGrow: ratio,
                flexBasis: `calc(var(--row-h) * ${ratio})`,
                aspectRatio: `${photo.width} / ${photo.height}`,
              }}
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                sizes={`(min-width: 640px) ${Math.round(rowHeight * ratio * 1.4)}px, 100vw`}
                draggable={false}
                className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/photo:scale-[1.025]"
              />
            </button>
          );
        })}
        <span aria-hidden="true" className="h-0" style={{ flexGrow: 1000 }} />
      </div>

      <Lightbox photos={photos} index={open} onIndex={setOpen} />
    </>
  );
}

export function Lightbox({
  photos,
  index,
  onIndex,
}: {
  photos: Photo[];
  // null = closed
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  // Mounted only after the first open, so nothing touches document on the server.
  const [used, setUsed] = useState(false);
  if (index !== null && !used) setUsed(true);
  if (!used) return null;
  return createPortal(
    <AnimatePresence>
      {index !== null ? <LightboxView key="lightbox" photos={photos} index={index} onIndex={onIndex} /> : null}
    </AnimatePresence>,
    document.body
  );
}

function LightboxView({
  photos,
  index,
  onIndex,
}: {
  photos: Photo[];
  index: number;
  onIndex: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const photo = photos[index];
  const many = photos.length > 1;
  const step = useCallback(
    (dir: 1 | -1) => onIndex((index + dir + photos.length) % photos.length),
    [index, onIndex, photos.length]
  );

  useEffect(() => {
    // Capture phase on window runs before a sheet's own document-level
    // handlers, so Esc closes only the lightbox and Tab stays inside it.
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onIndex(null);
      else if (many && e.key === "ArrowRight") step(1);
      else if (many && e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        const buttons = [...(ref.current?.querySelectorAll<HTMLElement>("button") ?? [])];
        const at = buttons.indexOf(document.activeElement as HTMLElement);
        buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
      } else return;
      e.preventDefault();
      e.stopPropagation();
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onIndex, step, many]);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption || "Image viewer"}
      className="fixed inset-0 z-[70] flex flex-col bg-white/90 backdrop-blur-2xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3">
        <p aria-live="polite" className="min-w-0 truncate text-[0.9375rem]">
          {photo.caption}
          {many ? (
            <span className="ml-3 tabular-nums text-muted">
              {index + 1} of {photos.length}
            </span>
          ) : null}
        </p>
        <button type="button" onClick={() => onIndex(null)} aria-label="Close image" className="icon-btn">
          <Icon name="close" />
        </button>
      </div>

      <motion.div
        key={photo.src}
        className="relative mx-4 min-h-0 flex-1 touch-none md:mx-20"
        initial={calm ? false : { scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={SPRING}
        drag={many ? "x" : "y"}
        dragSnapToOrigin
        dragElastic={0.6}
        dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
        onDragEnd={(_, { offset, velocity }) => {
          if (!many) {
            if (Math.abs(offset.y) > 100) onIndex(null);
          } else if (Math.abs(offset.x) > 70 || Math.abs(velocity.x) > 500) {
            step(offset.x < 0 ? 1 : -1);
          }
        }}
      >
        <Image src={photo.src} alt={photo.caption} fill sizes="100vw" className="object-contain" draggable={false} />
      </motion.div>

      <div className="flex h-20 items-center justify-center gap-3">
        {many ? (
          <>
            <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="icon-btn">
              <Icon name="left" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next image" className="icon-btn">
              <Icon name="right" />
            </button>
          </>
        ) : null}
      </div>
    </motion.div>
  );
}
