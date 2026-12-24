"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SPRING } from "@/lib/motion";

export type NavItem = { id: string; label: string };

export function Nav({ name, items, resumeUrl }: { name: string; items: NavItem[]; resumeUrl: string | null }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Whichever section crosses the middle of the screen is the current one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Main"
        className={`relative z-10 h-[var(--nav-h)] backdrop-blur-xl backdrop-saturate-[1.8] transition-colors duration-300 ${
          open ? "bg-surface" : "bg-white/75"
        }`}
      >
        <div className="wrap flex h-full items-center justify-between gap-6 text-sm">
          <a href="#top" onClick={() => setOpen(false)} className="display -mx-2 px-2 py-2 text-lg">
            {name}
          </a>

          <ul className="hidden items-center md:flex">
            {items.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 transition-colors duration-300 ${
                    active === id ? "text-ink" : "text-ink/65 hover:text-ink"
                  }`}
                >
                  {active === id ? (
                    <motion.span
                      layoutId="nav-active"
                      transition={SPRING}
                      className="absolute inset-0 rounded-full bg-ink/[0.07]"
                    />
                  ) : null}
                  <span className="relative">{label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            {resumeUrl ? (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-action px-3.5 py-1.5 text-white transition-colors hover:bg-[#0077ed]"
              >
                Résumé
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-3 flex h-11 w-11 cursor-pointer items-center justify-center md:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-[1.125rem]">
                <span
                  className={`absolute left-0 top-[1px] h-[1.5px] w-full rounded-full bg-ink transition-transform duration-300 ${open ? "translate-y-[4.25px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-[1px] left-0 h-[1.5px] w-full rounded-full bg-ink transition-transform duration-300 ${open ? "-translate-y-[4.25px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-0 h-dvh bg-surface pt-[calc(var(--nav-h)+1.5rem)] md:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={SPRING}
          >
            <ul className="wrap">
              {items.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...SPRING, delay: 0.06 + i * 0.035 }}
                >
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="display block py-3 text-3xl">
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
