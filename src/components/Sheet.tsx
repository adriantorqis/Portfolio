"use client";

import { motion, useDragControls } from "motion/react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SPRING, useCalm } from "@/lib/motion";
import { useModalDrawer } from "@/lib/useModalDrawer";
import { Icon } from "./Icon";

// Anything that opens. "page" grows out of the tile that was clicked until it
// fills the screen, and shrinks back into it on close. "card" is a centred
// panel, or a bottom sheet on phones. Both can be thrown away by dragging the
// top bar down.
//
// Render inside <AnimatePresence> so the closing animation gets to play.
export function Sheet({
  variant,
  origin,
  title,
  labelledBy,
  onClose,
  children,
}: {
  variant: "page" | "card";
  origin?: DOMRect | null;
  // Shown small in the top bar.
  title: string;
  labelledBy: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const drag = useDragControls();
  const calm = useCalm();
  useModalDrawer(panelRef, onClose);

  const [hidden] = useState(() => {
    if (calm) return { opacity: 0 };
    if (variant === "card") {
      return window.innerWidth < 640 ? { y: "100%" } : { opacity: 0, scale: 0.94, y: 36 };
    }
    if (!origin) return { opacity: 0, y: 60 };
    const right = document.documentElement.clientWidth - origin.right;
    const bottom = window.innerHeight - origin.bottom;
    return {
      opacity: 0,
      y: 0,
      clipPath: `inset(${origin.top}px ${right}px ${bottom}px ${origin.left}px round 28px)`,
    };
  });
  const shown =
    variant === "page" && !calm
      ? { opacity: 1, y: 0, clipPath: "inset(0px 0px 0px 0px round 0px)" }
      : { opacity: 1, scale: 1, y: 0 };

  return createPortal(
    <div
      className={`fixed inset-0 z-50 ${
        variant === "card" ? "flex items-end justify-center sm:items-center sm:p-6" : ""
      }`}
    >
      <motion.button
        type="button"
        tabIndex={-1}
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/35"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        className={`relative overflow-y-auto overscroll-contain bg-bg outline-none ${
          variant === "page"
            ? "h-full w-full"
            : "max-h-[92dvh] w-full max-w-2xl rounded-t-[1.75rem] shadow-2xl sm:max-h-[86dvh] sm:rounded-[1.75rem]"
        }`}
        initial={hidden}
        animate={shown}
        // Shrinking back is the point of closing, so the fade waits for it.
        exit={{
          ...hidden,
          transition: { ...SPRING, opacity: { duration: 0.18, delay: variant === "page" && !calm ? 0.26 : 0 } },
        }}
        transition={{ ...SPRING, opacity: { duration: 0.2 } }}
        drag="y"
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 140 || info.velocity.y > 600) onClose();
        }}
      >
        <div
          onPointerDown={(e) => {
            if (e.pointerType === "touch") drag.start(e);
          }}
          className="sticky top-0 z-20 touch-none bg-white/80 backdrop-blur-xl backdrop-saturate-[1.8]"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-1.5 mx-auto h-1 w-9 rounded-full bg-ink/20 sm:hidden" />
          <div
            className={`flex h-16 items-center justify-between gap-4 ${
              variant === "page" ? "wrap" : "pl-6 pr-3 sm:pl-10 sm:pr-5"
            }`}
          >
            <p className="truncate text-sm font-medium text-muted">{title}</p>
            <button
              type="button"
              onClick={onClose}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Close"
              className="icon-btn"
            >
              <Icon name="close" />
            </button>
          </div>
        </div>
        {children}
      </motion.div>
    </div>,
    document.body
  );
}
