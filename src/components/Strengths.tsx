import type { Strength } from "@/lib/types";
import { Reveal } from "./Reveal";

// The skills themselves, set large and read like a sentence.
export function Strengths({ strengths }: { strengths: Strength[] }) {
  return (
    <div className="mt-12 space-y-12 md:mt-20 md:space-y-16">
      {strengths.map((group) => (
        <Reveal key={group.title} className="grid gap-x-12 gap-y-3 md:grid-cols-[13rem_minmax(0,1fr)]">
          <h3 className="text-lg font-semibold text-action md:pt-2 md:text-xl">{group.title}</h3>
          <ul className="display text-[1.75rem] leading-[1.25] md:text-[2.75rem] md:leading-[1.2]">
            {group.skills.map((skill, i) => (
              <li key={skill} className="inline">
                {skill}
                {i < group.skills.length - 1 ? ", " : ""}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
