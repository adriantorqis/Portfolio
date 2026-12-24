"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Achievement } from "@/lib/types";
import { AchievementDetail } from "./AchievementDetail";
import { Icon } from "./Icon";
import { Medal } from "./Medal";
import { Reveal } from "./Reveal";

export function Achievements({ achievements }: { achievements: Achievement[] }) {
  const [open, setOpen] = useState<Achievement | null>(null);
  const wins = achievements.filter((a) => /^1st/i.test(a.rank));
  const others = achievements.filter((a) => !wins.includes(a));

  // Rows of three; a remainder of one or two leads as larger tiles.
  const lead = wins.length % 3;

  return (
    <>
      {wins.length ? (
        <ul className="grid gap-4 md:grid-cols-6 md:gap-5">
          {wins.map((a, i) => {
            const large = i < lead;
            return (
              <Reveal
                as="li"
                key={a.slug}
                delay={(large ? i : (i - lead) % 3) * 80}
                className={large ? (lead === 1 ? "md:col-span-6" : "md:col-span-3") : "md:col-span-2"}
              >
                <article className={`tile flex h-full ${large ? "md:gap-8 md:py-12" : "md:flex-col md:items-start md:gap-0"} items-center gap-5 bg-gradient-to-b from-[#fdf0cb] to-[#fbf8ef] p-6 md:p-8`}>
                  <motion.span
                    className="fx inline-block [perspective:600px]"
                    initial={{ rotateY: -200 }}
                    whileInView={{ rotateY: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: "spring", bounce: 0.25, duration: 1.5, delay: i * 0.07 }}
                  >
                    <Medal rank={a.rank} tone={a.tone} size={large ? 176 : 112} className="max-md:![height:84px] max-md:![width:84px] max-md:![font-size:28px]" />
                  </motion.span>
                  <div className={`min-w-0 flex-1 ${large ? "" : "md:pt-10 md:pr-11"}`}>
                    <h3 className={`display text-2xl ${large ? "md:text-4xl" : "md:text-[1.75rem]"}`}>
                      <button type="button" className="tile-hit" onClick={() => setOpen(a)}>
                        {a.organizer}
                      </button>
                    </h3>
                    <p className={`mt-1.5 leading-snug text-ink/75 ${large ? "md:text-lg" : ""}`}>{a.title}</p>
                    {a.context ? <p className="mt-0.5 text-[0.9375rem] text-ink/65">{a.context}</p> : null}
                  </div>
                  <span className="plus absolute bottom-6 right-6 max-md:hidden">
                    <Icon name="plus" />
                  </span>
                </article>
              </Reveal>
            );
          })}
        </ul>
      ) : null}

      {others.length ? (
        <Reveal className="mt-4 overflow-hidden rounded-[1.75rem] bg-surface md:mt-5">
          <ul className="px-4 py-2 md:px-6">
            {others.map((a) => (
              <li key={a.slug} className="border-b border-line/70 last:border-0">
                <button
                  type="button"
                  onClick={() => setOpen(a)}
                  className="group -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-4 rounded-2xl px-2 py-4 text-left md:gap-6"
                >
                  <Medal rank={a.rank} tone={a.tone} size={60} />
                  <span className="min-w-0 flex-1 md:grid md:grid-cols-[1fr_1fr] md:items-center md:gap-6">
                    <span className="display block text-lg leading-snug md:text-xl">{a.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug text-muted md:mt-0">
                      {a.organizer}
                      {a.context ? <span className="block">{a.context}</span> : null}
                    </span>
                  </span>
                  <span className="text-muted transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 group-hover:text-ink">
                    <Icon name="right" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}

      <AnimatePresence>
        {open ? <AchievementDetail key={open.slug} achievement={open} onClose={() => setOpen(null)} /> : null}
      </AnimatePresence>
    </>
  );
}
