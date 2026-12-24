"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

// A native horizontal scroller with previous/next buttons that know when
// they've run out. Children are the snap points.
export function Shelf({
  label,
  className = "",
  controlsClassName = "",
  children,
}: {
  label: string;
  className?: string;
  controlsClassName?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      resize.disconnect();
    };
  }, []);

  function step(direction: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.75, behavior: "smooth" });
  }

  return (
    <div role="group" aria-label={label}>
      <ul ref={ref} className={`shelf ${className}`}>
        {children}
      </ul>
      {edge.start && edge.end ? null : (
        <div className={`mt-5 flex justify-end gap-2.5 ${controlsClassName}`}>
          <button type="button" className="icon-btn" aria-label="Previous" disabled={edge.start} onClick={() => step(-1)}>
            <Icon name="left" />
          </button>
          <button type="button" className="icon-btn" aria-label="Next" disabled={edge.end} onClick={() => step(1)}>
            <Icon name="right" />
          </button>
        </div>
      )}
    </div>
  );
}
