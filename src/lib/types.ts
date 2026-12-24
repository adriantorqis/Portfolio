export type CoverMediaKind = "image" | "gif" | "video";

// Every *_path field is a root-relative path under /public (e.g.
// "/media/projects/foo/cover.mp4") or null — no more resolving a storage
// bucket + object key into a URL, the path already *is* the URL.
export type Project = {
  slug: string;
  title: string;
  description: string;
  cover_image_path: string | null;
  cover_media_kind: CoverMediaKind;
  cover_poster_path: string | null;
  tags: string[];
  featured: boolean;
  link_url: string | null;
  file_path: string | null;
  sort_order: number;
  // Case-study context, all optional in the JSON.
  subtitle: string | null; // a one-line "what it is", shown under the title
  award: string | null; // e.g. "1st Place — ITTODAY UI/UX Competition 2026"
  role: string[];
  tools: string[];
  // Up to three real numbers, shown large under the cover.
  highlights: { value: string; label: string }[];
  // The tangible outputs, shown as "What we made".
  deliverables: { title: string; detail: string }[];
  skills: string[];
  team: string[]; // teammates, credited by name
  links: ProjectLink[]; // extra links beyond link_url (demo video, deck…)
  // The project's own colour, washed across the top of its tile.
  tint: string | null;
  // 0–1: how far down the cover the artwork starts. Covers exported with a
  // title baked in get cropped to just the artwork, since the page sets the
  // title itself.
  cover_focus: number;
  // Featured project only: transparent cut-outs for the scroll scene.
  scene: { image: string; label: string }[];
  // Not in the JSON — every image in public/media/projects/<slug>/gallery/.
  gallery: Photo[];
};

// One group in "What I'm good at".
export type Strength = { title: string; skills: string[] };

export type ProjectLink = { label: string; url: string };

export type Resume = {
  file_path: string;
  original_filename: string | null;
};

export type Profile = {
  headline: string;
  keywords: string[]; // the words that roll after the name in the hero
  tagline: string;
  bio: string;
  story: string;
  now_status: string;
  hero_image_path: string | null;
  skills: string[];
  email: string | null;
  socials: Record<string, string>;
  resume: Resume | null;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string | null;
  sort_order: number;
};

// A photo whose own file dictates its shape and caption — width/height are
// the source file's real pixel dimensions (read at build time), not a fixed
// crop, and caption is derived from the filename so there's nothing to
// register anywhere: rename the file, the caption changes on next build.
export type Photo = {
  src: string;
  width: number;
  height: number;
  caption: string;
};

// rank is free text on purpose ("1st", "Top 4", "Top 5%") — it's shown
// verbatim as the big numeral, so any placement wording works.
export type Achievement = {
  // Also the folder name: photos live in public/media/achievements/<slug>/
  slug: string;
  rank: string;
  title: string;
  organizer: string;
  year: number | null;
  // Optional scale line, e.g. "out of 150+ participants" — shown under the title.
  context?: string;
  // Optional colour override; otherwise derived from the rank text.
  tone?: "gold" | "silver" | "bronze" | "teal" | "violet";
  // The story shown when the row is opened; "\n\n" separates paragraphs and
  // **word** highlights, same as the bio.
  story: string;
  // Not in the JSON — filled from the folder at build time.
  photos: Photo[];
  sort_order: number;
};

// Filled at build time from the Credly badge page's own metadata — the JSON
// only holds the link. title/issuer/image fall back to null if Credly can't
// be reached, and the card still renders as a plain link.
export type Certificate = {
  url: string;
  title: string | null;
  issuer: string | null;
  description: string | null;
  image: string | null;
};

// icon is resolved at build time from public/media/tools/<name>.(svg|png|…)
// — null means no file was found and a monogram is shown instead.
export type Tool = {
  name: string;
  icon: string | null;
  // Used for the monogram tile when there's no icon file.
  abbr: string | null;
  color: string | null;
};

export type Experience = {
  slug: string;
  // Groups the list: e.g. "Work", "Organization & Academic", "Education".
  category: string;
  role: string;
  organization: string;
  period: string;
  // One line on the list row.
  summary: string;
  // The longer, personal write-up shown when the row is opened. Supports the
  // same light markup as project descriptions (see lib/rich-text.ts).
  story: string;
  bullets: string[];
  // An optional titled group of chips, e.g. "Courses taught".
  highlights_title: string | null;
  highlights: string[];
  // Not in the JSON — every image in public/media/experiences/<slug>/.
  photos: Photo[];
  sort_order: number;
};
