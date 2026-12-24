# Editing this site

Everything here is a plain file. No login, no database, no dashboard —
edit a file, `git push`, and the live site updates in about a minute
(Vercel rebuilds on every push to the connected branch).

## Add a project

Create a new file in `content/projects/`, named after the slug
(e.g. `content/projects/my-new-thing.json`):

```json
{
  "slug": "my-new-thing",
  "title": "My New Thing",
  "description": "One or two sentences. Use \n\n for a paragraph break — the detail panel splits on it.",
  "tags": ["design", "react"],
  "featured": false,
  "link_url": "https://example.com",
  "file_path": "/media/projects/my-new-thing/case-study.pdf",
  "cover_image_path": "/media/projects/my-new-thing/cover.jpg",
  "cover_media_kind": "image",
  "cover_poster_path": null,
  "sort_order": 1
}
```

Only `slug` and `title` are required — everything else can be `null`,
`""`, `[]`, or omitted entirely and the site fills in a sane default.

**`cover_media_kind`** is one of `"image"`, `"gif"`, or `"video"` — it
controls how the cover renders (the video player, muted/looped/autoplay-
in-view, is only used for `"video"`). It does **not** get guessed from the
file extension, so set it to match whatever file `cover_image_path` points
at.

**`cover_poster_path`** is only used for `"video"` covers — a still frame
shown before the video starts playing. Leave it `null` for images and
GIFs. If you have a video but no poster handy, `null` is fine too — it
just falls back to the browser's own first-frame preview.

**Media files** go under `public/media/projects/<slug>/` and are referenced
by their path starting with `/media/...` (root-relative — `public/` itself
is never part of the URL). Any format `next/image` or `<video>` can handle:
JPG/PNG/WebP/AVIF for images, GIF for GIFs, MP4/WebM for video.

**Sort order**: projects are sorted by `sort_order` ascending, then by
title. Lower numbers come first.

To remove a project, delete its file (and its media folder, if you want to
reclaim the space — nothing else references it).

## Edit the profile

`content/profile.json` — headline, bio, the "currently" line, skills,
email, socials, hero portrait, résumé:

```json
{
  "headline": "Adrian",
  "keywords": ["innovator", "creative"],
  "tagline": "The one line in the opening.",
  "bio": "First paragraph.\n\nSecond paragraph.",
  "story": "The \"off the clock\" section.",
  "now_status": "What you're heads-down on right now.",
  "hero_image_path": "/media/profile/hero.jpg",
  "skills": ["Product Design", "React", "TypeScript"],
  "email": "you@example.com",
  "socials": { "github": "https://github.com/you", "linkedin": "https://linkedin.com/in/you" },
  "resume": { "file_path": "/media/resume.pdf", "original_filename": "Your Name — Resume.pdf" }
}
```

`**bold**` words in `bio` show in blue. Leave `story` or `now_status` as `""`
and they simply don't appear.

## Add a testimonial

`content/testimonials.json` is a plain array — append an entry:

```json
{ "quote": "Handed them a vague problem...", "author": "Dana Whitfield", "role": "VP Product, Northline", "sort_order": 0 }
```

The whole "Endorsements" section on the site disappears automatically
when this array is empty — it starts empty on purpose rather than shipping
placeholder quotes as if they were real.

## Why JSON and not a CMS

This is deliberately the simplest thing that works: content lives in git
right next to the code, there's nothing to keep paid/awake/patched, and
"add a project" is one new file. If editing raw JSON ever gets annoying,
the natural upgrade is a local script that scaffolds a new project file
from a few prompts — ask for that if you want it.

## Achievements

`content/achievements.json` is an array. Every `"1st"` gets a gold medal tile;
everything else goes in the list below them. Clicking one opens its story:

```json
{ "slug": "ittoday", "rank": "1st", "title": "UI/UX Competition", "organizer": "ITTODAY", "year": 2026, "story": "Paragraph with a **highlight**.\n\nSecond paragraph.", "sort_order": 1 }
```

Photo proof: drop any images in `public/media/achievements/<slug>/` — no JSON
entry needed. The layout adapts to however many are in the folder (1 photo is
full width, 3 is one big + two, more wrap into balanced rows), and each file
name becomes its caption. Optional `"tone"`: `gold`, `silver`, `bronze`,
`teal` or `violet` overrides the colour derived from the rank.

## Certifications

`content/certificates.json` is just a list of Credly public links:

```json
{ "url": "https://www.credly.com/badges/<id>/public_url", "sort_order": 2 }
```

The title, issuer and badge image are read from each Credly page when the site
builds, so adding one is pasting a link and pushing. (If Credly can't be
reached during a build, that card falls back to a plain link.)

## Before you push new photos

```bash
npm run optimize
```

Shrinks everything in `public/media` to web size, converts iPhone HEIC photos
(which browsers can't show), removes location data, and fixes any paths in the
JSON that changed. Files it has already handled are skipped. It replaces the
files in that folder, so keep full-size originals somewhere else.

## How projects are laid out

The `"featured": true` project gets the full-screen scene, projects with an
`award` get large tiles, and the rest get small ones. The medal takes its
text from the start of `award` (`1st Place — …`, `Top 6 Finalist — …`). Optional look settings:

```json
"tint": "#5b8cff",
"cover_focus": 0.4,
"scene": [{ "image": "/media/projects/kind/phones/1-moments.webp", "label": "Kindred moments" }]
```

- `tint` is the project's colour, washed across its tile and case study.
- `cover_focus` crops the top off the cover, for covers with a title baked in.
  `0.4` means the artwork starts 40% of the way down. Leave it out to show the
  whole cover.
- `scene` is for the featured project: transparent phone images that rise as
  you scroll. Without it the cover is used.

## Project screenshots & case-study details

Drop any screenshots, flows or composites into
`public/media/projects/<slug>/gallery/` — no JSON, no renaming. When the
project is opened they're laid out automatically: every image keeps its real
shape, each row is one height and spans the full width, and clicking an image
opens it full-screen (← / → to browse). Order is by filename (prefix `01-`,
`02-` to control it); a real filename becomes the caption.

Optional fields in each `content/projects/<slug>.json`:

```json
"award": "1st Place — ITTODAY UI/UX Competition 2026",
"role": ["UI/UX Designer", "UX Researcher"],
"tools": ["Figma", "Maze"],
"skills": ["User research", "UI design"],
"highlights": [{ "value": "300", "label": "survey responses" }],
"deliverables": [{ "title": "Interactive prototype", "detail": "High-fidelity Figma flows…" }],
"team": ["Teammate Name"],
"links": [{ "label": "Demo video", "url": "https://…" }]
```

- `highlights` are up to three real numbers, shown large.
- `deliverables` are the things you made, shown as "What we made".
- The first three `skills` also show on the project's tile.
- The first paragraph of `description` opens the page; the rest comes after.

## What I'm good at

`content/strengths.json` is the list of skills, in groups. The award total ("10+") counts the entries in `achievements.json`, rounded
down to the nearest ten.

## Tools

`content/tools.json` is a list of names. Put a logo in `public/media/tools/`
named like the tool (`Figma.svg`, `visual-studio-code.png`) and it's picked
up; without one a monogram tile is shown. Project `tools` reuse these logos.

## Experiences

`content/experiences.json` — one entry per role, grouped by
`category`. A category with 5 or more entries becomes a feature: the first entry
leads and the rest are cards to swipe through. Clicking one opens its story:

```json
{
  "slug": "lab-assistant",
  "category": "Work",
  "role": "Laboratory Assistant",
  "organization": "Information Systems Laboratory",
  "period": "January 2026 – Present",
  "summary": "One line shown on the row",
  "story": "The personal write-up. **bold** works, blank line = new paragraph.",
  "bullets": ["Taught 4 classes…", "Evaluated assignments…"],
  "highlights_title": "Courses taught",
  "highlights": ["Database Fundamentals", "System Analysis and Design"],
  "sort_order": 0
}
```

Photos go in `public/media/experiences/<slug>/`. The first one also appears on
the card.

## Long descriptions

Project `description` and experience `story` support light markup — a block
starting with `## ` is a heading, a block of lines starting with `- ` is a
list, and `**text**` is bold. Separate blocks with a blank line. The project
card shows `subtitle` (or the first paragraph) as its teaser.

A project's cover is picked up automatically from
`public/media/projects/<slug>/cover.png` (or .jpg/.webp/.gif/.mp4) — no
`cover_image_path` needed.
