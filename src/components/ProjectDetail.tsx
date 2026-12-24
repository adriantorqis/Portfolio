"use client";

import { awardRank } from "@/lib/achievement-tone";
import type { Project, Tool } from "@/lib/types";
import { CoverArt, tintWash } from "./CoverArt";
import { Gallery } from "./Gallery";
import { Icon } from "./Icon";
import { Medal } from "./Medal";
import { RichText } from "./RichText";
import { Sheet } from "./Sheet";
import { ToolChip } from "./ToolBadge";

export function ProjectDetail({
  project,
  origin,
  tools,
  onClose,
}: {
  project: Project;
  // The tile it was opened from, which it grows out of and returns to.
  origin: DOMRect | null;
  // Every known tool, so a project's tool names can pick up their icons.
  tools: Tool[];
  onClose: () => void;
}) {
  // The opening paragraph introduces the project; the proof and the outputs
  // come next, then the rest of the story.
  const [lead, ...rest] = project.description.split(/\n\s*\n/);
  const headingId = `project-detail-${project.slug}`;
  const rank = awardRank(project.award);
  const hasFacts = project.role.length || project.skills.length || project.tools.length || project.team.length;

  return (
    <Sheet variant="page" origin={origin} title={project.title} labelledBy={headingId} onClose={onClose}>
      <div className="-mt-16 pb-10 pt-16 md:pb-14" style={tintWash(project, 42)}>
        <div className="wrap pt-10 text-center md:pt-16">
          <h2 id={headingId} className="display text-5xl md:text-7xl lg:text-[5.5rem]">
            {project.title}
          </h2>
          {project.subtitle ? (
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-xl text-ink/75 md:text-2xl">{project.subtitle}</p>
          ) : null}
          {project.award && rank ? (
            <p className="mt-6 inline-flex items-center gap-3 text-left text-ink/80">
              <Medal rank={rank} size={48} />
              {project.award.replace(" — ", ", ")}
            </p>
          ) : null}
          {project.link_url || project.file_path || project.links.length ? (
            <div className="mt-7 flex flex-wrap justify-center gap-2.5">
              {project.link_url ? (
                <a href={project.link_url} target="_blank" rel="noreferrer" className="btn">
                  Open the Figma prototype <Icon name="out" />
                </a>
              ) : null}
              {project.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="btn btn-quiet">
                  {l.label} <Icon name="out" />
                </a>
              ))}
              {project.file_path ? (
                <a href={project.file_path} target="_blank" rel="noreferrer" className="btn btn-quiet">
                  Download file <Icon name="down" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      <div className="mx-auto max-w-6xl overflow-hidden lg:rounded-b-[1.75rem]">
        <CoverArt project={project} sizes="(min-width: 1152px) 1152px, 100vw" />
      </div>

      <div className="wrap py-16 md:py-24">
        <RichText source={lead} className="mx-auto max-w-3xl text-pretty text-xl text-ink! md:text-2xl md:leading-snug" />

        {project.highlights.length ? (
          <dl className={`mt-14 grid gap-x-10 gap-y-9 md:mt-20 ${project.highlights.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
            {project.highlights.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end border-t border-line pt-5">
                <dt className="mt-2 max-w-[17rem] leading-snug text-muted">{item.label}</dt>
                <dd className="display text-5xl lg:text-6xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {project.deliverables.length ? (
          <div className="mt-16 rounded-[1.75rem] bg-surface px-6 py-10 md:mt-24 md:px-12 md:py-14">
            <h3 className="display text-3xl md:text-4xl">What we made</h3>
            <dl className="mt-8 grid gap-x-12 gap-y-7 md:mt-10 md:grid-cols-2">
              {project.deliverables.map((item) => (
                <div key={item.title}>
                  <dt className="text-lg font-semibold">{item.title}</dt>
                  <dd className="mt-1 max-w-[30rem] leading-relaxed text-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        <div className={hasFacts ? "mt-16 md:mt-24 grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16" : ""}>
          <RichText source={rest.join("\n\n")} className="max-w-[42rem] md:text-lg [&>h3:first-child]:pt-0" />

          {hasFacts ? (
            <dl className="space-y-7 self-start text-[0.9375rem] md:sticky md:top-24">
              {project.role.length ? (
                <div>
                  <dt className="font-semibold">Role</dt>
                  {project.role.map((r) => (
                    <dd key={r} className="mt-1 text-muted">
                      {r}
                    </dd>
                  ))}
                </div>
              ) : null}
              {project.skills.length ? (
                <div>
                  <dt className="font-semibold">Skills</dt>
                  {project.skills.map((s) => (
                    <dd key={s} className="mt-1 text-muted">
                      {s}
                    </dd>
                  ))}
                </div>
              ) : null}
              {project.tools.length ? (
                <div>
                  <dt className="font-semibold">Tools</dt>
                  <dd className="mt-2.5 flex flex-wrap gap-2">
                    {project.tools.map((name) => (
                      <ToolChip
                        key={name}
                        tool={
                          tools.find((t) => t.name.toLowerCase() === name.toLowerCase()) ?? {
                            name,
                            icon: null,
                            abbr: null,
                            color: null,
                          }
                        }
                      />
                    ))}
                  </dd>
                </div>
              ) : null}
              {project.team.length ? (
                <div>
                  <dt className="font-semibold">Made with</dt>
                  {project.team.map((name) => (
                    <dd key={name} className="mt-1 text-muted">
                      {name}
                    </dd>
                  ))}
                </div>
              ) : null}
            </dl>
          ) : null}
        </div>

        {project.gallery.length ? (
          <div className="mt-20 md:mt-28">
            <h3 className="display text-3xl md:text-4xl">Inside the project</h3>
            <div className="mt-8">
              <Gallery photos={project.gallery} rowHeight={300} />
            </div>
          </div>
        ) : null}
      </div>
    </Sheet>
  );
}
