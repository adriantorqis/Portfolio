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
  const headingId = `project-detail-${project.slug}`;
  const rank = awardRank(project.award);
  const hasFacts = project.role.length || project.tools.length || project.tags.length;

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
        <div className={hasFacts ? "grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16" : ""}>
          <RichText source={project.description} className="max-w-[42rem] md:text-lg" />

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
              {project.tags.length ? (
                <div>
                  <dt className="font-semibold">Focus</dt>
                  <dd className="mt-1 text-muted first-letter:uppercase">{project.tags.join(", ")}</dd>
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
