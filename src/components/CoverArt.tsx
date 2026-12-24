import type { Project } from "@/lib/types";
import { ProjectMedia } from "./ProjectMedia";

// The cover cropped to its artwork (see cover_focus), so the page can set the
// project's name in its own type instead of repeating the baked-in one.
export function CoverArt({
  project,
  sizes,
  playTrigger,
}: {
  project: Project;
  sizes: string;
  playTrigger?: "inView" | "hover";
}) {
  if (!project.cover_image_path) return null;
  const ratio = project.cover_focus ? 4 / 3 / (1 - project.cover_focus) : 16 / 9;
  return (
    <div className="cover relative w-full" style={{ aspectRatio: ratio }}>
      <ProjectMedia
        src={project.cover_image_path}
        posterSrc={project.cover_poster_path}
        kind={project.cover_media_kind}
        sizes={sizes}
        playTrigger={playTrigger}
      />
    </div>
  );
}

// The project's colour fading to white by the bottom edge. Goes on the block
// directly above the artwork: covers sit on white, so the two join unseen.
export function tintWash(project: Project, strength = 38): React.CSSProperties {
  const tint = project.tint ?? "#b9c4d6";
  return {
    background: `linear-gradient(180deg, color-mix(in srgb, ${tint} ${strength}%, white), white)`,
  };
}
