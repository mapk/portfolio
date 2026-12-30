# Portfolio (markuraine.com)

Personal portfolio for Mark Uraine (design leader; founder of Last Picked, Sr. Manager of Product Design at Shopmonkey). Single-page Next.js site with an old-school terminal look: monospace type, tree-glyph lists, glitch load-in, CRT scanlines, and a yellow (`#d8e04e`) accent on a deep green-black (`#030f09`) background.

Repo: `github.com/mapk/portfolio`. Deployed on Vercel (Vercel Analytics is wired in `layout.tsx`).

## Next steps

When asked about next steps, what's next, the to-do list, or what to work on for this portfolio, read `NEXT-STEPS.md` and walk through its **What's next (open items)** section: each open item with its priority, what it needs from Mark, and its done-when check. Use the round sections below it for details and file locations. Don't re-raise anything listed under deliberate choices. Keep the file updated: when an item is finished, tick it, move it to **Done** with its PR number, and tick it in its round section. Note: `NEXT-STEPS.md` is gitignored, so it lives only in this local checkout.

Several items need facts only Mark can supply (team sizes, outcomes, talk recordings, what's public). Ask rather than invent leadership claims, metrics, or talk descriptions.

## Stack

- Next.js 16 (App Router, Turbopack dev), React 19, TypeScript (strict)
- Tailwind CSS v4 via `@tailwindcss/postcss`. No `tailwind.config`; theme tokens live in `@theme inline` in `src/app/globals.css`
- `motion` (`motion/react`) for the preview panel and media transitions
- `@vercel/analytics`
- Path alias: `@/*` → `src/*`

## Commands

```bash
npm run dev     # localhost:3000
npm run build
npm run lint    # eslint (next core-web-vitals + typescript)
```

No test suite. Verify changes with `npm run lint`, `npm run build`, and by looking at the page (desktop ~1024px+, and 375px mobile).

Package manager is **npm** (`package-lock.json`). Use `npm install` / `npm ci`. Don't use pnpm or yarn or commit their lockfiles; a second lockfile changes what Vercel installs.

## Layout of the code

```
src/app/layout.tsx        Fonts (next/font/local + Roboto Mono fallback), metadata, CRT overlay,
                          GlitchScramble, Analytics
src/app/page.tsx          Server component. Renders PortfolioGrid inside <main>
src/app/not-found.tsx     Terminal-style 404 ("bash: cd: /path: No such file or directory")
src/app/globals.css       Type scale, baseline grid, layout vars, terminal styles, all keyframes
src/components/
  PortfolioGrid.tsx       Client. ALL page content (PROJECTS, TALKS, SOCIAL_LINKS, intro bio) + two-column
                          layout + preview panel open/close logic
  ProjectPreview.tsx      Preview panel body: video/image/type specimen, description, visit link.
  StoryPreview.tsx        Leadership story panel: title, meta, BeforeAfter sliders/image, stats, description
  BeforeAfter.tsx         Before/after comparison slider (drag, arrow keys, caption jump buttons)
                          Exports the `Project` type
  GlitchScramble.tsx      Character-scramble effect on `.glitch-in` intro and link hover. Exports GLYPHS
  NameWithBlob.tsx        Name + yellow dot easter egg (cursor follow, click-to-place dots, audio, yellow flood)
  TypeSpecimen.tsx        Live specimen for the Typefaces project (sizes in cqw)
  MissingPath.tsx         Prints the requested path on the 404 page
public/screenshots/       Project preview media (.mp4 videos, .jpg/.png stills)
public/fonts/             Berkeley Mono (body) + display faces for the Typefaces specimen
public/audio/             Easter-egg sound clips
```

`README.md` is still the create-next-app boilerplate; don't trust it.

## Editing content

Almost all copy is in `src/components/PortfolioGrid.tsx`:

- **Intro bio**: the `<p>` under `<NameWithBlob>`. Links in it are plain `<a target="_blank" rel="noopener noreferrer">`.
- **`PROJECTS: Project[]`**: order in the array = order on the page.
  - `id` (kebab-case, unique), `title`, `listDescription` (one short line in the list), `previewDescription` (paragraph in the panel), optional `url` (leave it off for private projects: the media isn't a link and the visit link is hidden).
  - `status` (e.g. `"Live"`), optional `year`, and `role` (e.g. `"solo, design + build"`) render above the preview description. With a `year`, the year sits in the gutter (centred between the panel's two rules at split, left of the indented text below it) and the meta line is just the role; without, it reads `Live · solo, design + build`. Leave `year` off when Mark doesn't want a date shown.
  - Media: `screenshot` path under `/screenshots/`. `.mp4`/`.webm` renders through `VideoWithLoader` (autoplay, muted, loop, ASCII loader); anything else is an `<img>`. Set `typeSpecimen: true` instead to render `TypeSpecimen`.
  - `shadow: true` adds the heavy drop shadow (used on the "studio-blk" videos). `aspect` overrides the reserved video ratio (default `"1656 / 1080"`).
  - Non-Latin titles are fine (Cyrillic, Hebrew); use `\u` escapes for curly quotes / RTL text as the existing entries do. `tolkovanye` gets a one-off `text-xs` title size, keyed by id.
- **`STORIES: Story[]`**: leadership work. Listed first in the middle column under "Design Leadership" (above Projects), and also opened from buttons in the intro bio (`storyButton(id, text)`). Both lists render through the shared `listItem()` row. Rendered by `StoryPreview.tsx` in the same preview panel as projects; one `selectedId` drives both. Fields: `id`, `title`, optional `listTitle` (list label when it differs from `title`; currently unused), `listDescription`, `meta`, `url`, `description` (blank lines `\n\n` split paragraphs), optional `comparisons` (`{ label, before, after, aspect? }`) rendered as `BeforeAfter` sliders, optional `image` (`{ src, alt, aspect }`, a single still in place of sliders), and optional `stats` (`{ value, label }`, shown as cards under the sliders). Shopmonkey screens live in `public/screenshots/shopmonkey/` (exported from the Figma "Before / After" file, 1440×900).
- **`TALKS`**: `{ year, title, url? }`, newest first. No `url` renders plain text. React key is `year-title-url`, so duplicate titles need distinct years/urls.
- **`SOCIAL_LINKS`**: `{ label, url }`. Plain links, flush left with the bio text (no gutter glyph).
- **Site metadata** (title/description): `metadata` in `src/app/layout.tsx`.

To add a project: drop media in `public/screenshots/`, append to `PROJECTS`. If you add new fields to `Project`, update the type in `ProjectPreview.tsx` and render them there.

## Design system and conventions

Preserve the terminal aesthetic. Keep changes in the existing visual language rather than introducing new components or styles.

- **Colors**: background `bg-ground` (`#030f09`, with `ground-deep` (type specimen), `ground-media`, `ground-card` and `ground-line` for surfaces and borders; tokens in `@theme inline`); body text `zinc-400` (the `zinc-200` to `zinc-700` steps are overridden in `@theme inline` with a slight green tinge); headings/links `white`; dim glyphs `zinc-600`/`zinc-700`; borders/dividers `#15291f`; accent/hover/active/selection `#d8e04e`. Colors are hard-coded hex/Tailwind classes, not CSS variables. Site is dark-only (`<html className="dark">`).
- **Type**: everything is monospace (`font-mono` → Berkeley Mono, Roboto Mono fallback). The Tailwind scale is overridden one px smaller than default (`text-sm` = 13px, base = 15px). Section headings are `text-sm uppercase` `<h2>`s.
- **Baseline grid**: `--baseline: 1.25rem` on `.baseline-grid`. All vertical spacing should be multiples of it: `mb-[var(--baseline)]`, `mt-[calc(var(--baseline)*2)]`, `space-y-[var(--baseline)]`. Text elements inside the grid get `line-height: var(--baseline)`. `ProjectPreview` rounds the media block up to whole baselines so text below stays on the grid. Add `show-grid` to an ancestor class to draw debug baseline rules.
- **List rows**: `.list-row` = grid of a dim gutter glyph + content with hanging indent (the `BeforeAfter` caption). Social links have no gutter. Project and talk rows use `.year-row` with the year in a `.year-cell`: below 48rem the year sits left with a 2-char gap; at two columns the year column is `--title-x` wide (the middle gap) and the year is centred in it.
- **Vertical rules**: all are the notched `--divider-line` gradient (1px, zinc-600 notches top and bottom, `#15291f` between), drawn as a border with `border-image` or as a 1px background, so they stay put while a column scrolls. Rules sit flush against text edges; columns have no horizontal padding, only gaps. New rules belong on this grid, and preview-panel rules are separate `notched-rule` elements drawn top to bottom (clip-path), never part of the sliding panel. The column rules don't animate: they're drawn from the first paint, before the text glitches in.
- **External links**: add `className="external-link"` to get the `↗` that appears on hover without shifting layout.
- **Load-in stagger**: every line that should glitch in gets `className="glitch-in"` and `style={nextLine()}` (sets `--i`, the stagger slot, in document order). The whole intro waits `--intro-delay` (2s) while the yellow dot pulses. Inside the preview panel, use explicit `animationDelay` instead.
- **Hover scramble**: `GlitchScramble` scrambles text in `a` (without img/svg) and `[data-project-button]` on hover. It only mutates Text node values and restores them exactly, and only scrambles printable ASCII so monospace widths never change. Don't wrap scrambled text in per-character elements; colour comes from the CSS Custom Highlight API.
- **Reduced motion**: `prefers-reduced-motion` disables `.glitch-in`, the intro pulse, and CRT flicker; video loader stops animating. Any new animation must respect it too.
- **Accessibility**: project items are `<button>`s with `aria-pressed` and `aria-label`; decorative glyphs are `aria-hidden`; Escape and click-outside close the panel. Keep keyboard focus visible.

## Layout behaviour

Defined by CSS vars in `globals.css`:

- `--gutter`: `clamp(1rem, 3.5vw, 3rem)` below 48rem; from 48rem fixed to `--title-x` (year + 2 chars, ~47px) so every gap is the same width. `--col-w`: each column's width, `25.5rem` (408px). `--main-w`: content width, `2 × --col-w + 4 × --gutter` (64rem below 48rem). `--peek`: room kept free for the preview at wide sizes.
- **< 48rem**: single column, whole page scrolls, no vertical rules.
- **≥ 48rem**: two columns (bio/links | leadership/projects/talks), each scrolls independently inside a `100svh` viewport, scrollbars hidden. Grid is `col │ gap │ gap │ col`, both columns `minmax(0, --col-w)` so they shrink equally when space is short. Reading left to right: page-margin gap, rule, left column, rule, gap, centre rule, gap (years), rule, right column, rule, gap. The left column's scroll area reaches back over the margin (so the dot's pulse isn't clipped) and draws its left rule as a background; the right column spans the second gap (grid-column `3 / 5`), its left border is the centre rule, and the rule before the titles is a background at `--title-x`.
- **≥ 72rem (`split` breakpoint, custom Tailwind breakpoint)**: preview panel docks beside the content (no backdrop, no close button). Its edge rule is at `--main-w` (one gap past the right column), and a second rule one gap further in marks the left edge of the media and description (the description's `--title-x` indent, which holds the year in the slide-over, is dropped at split). Both rules are drawn top to bottom in `PortfolioGrid.tsx`. `--main-w` is capped at `100vw - --peek`, so the columns narrow when the window is too small to show both. Below 72rem the panel slides over with a dimmed backdrop and an × button.
- Story previews open at the same panel width as projects. Unlike project media (which bleeds off the right edge), story sliders/images are `w-full` inside a right gutter so they're never cropped.

Check both sides of 48rem and 72rem after layout changes.

In the two-column layout each scroll column ends with 5 baselines of bottom padding.

## Gotchas

- **Turbopack can serve stale `globals.css`.** Edits written by shell/python scripts are often missed by the running dev server, and occasionally even an Edit-tool change is. Edit CSS with the Edit tool, then confirm the new rule is in the CSS served from `localhost:3000` before calling it done. If stale, make a trivial second edit; failing that, `rm -rf .next && npm run dev`.
- `.next/` and `tsconfig.tsbuildinfo` exist locally but are gitignored; ignore them.
- The easter egg in `NameWithBlob.tsx` adds global side effects (custom cursor `<style>`, `yellow-bg-active` class on `<body>`, document click listener). Any new global styles may need a `.yellow-bg-active` override so text stays readable on the yellow flood.
- Don't add Tailwind config files or a component library; tokens belong in `@theme inline`.

## Git workflow

- Work on a branch named `<type>/<short-name>` (e.g. `update/terminal-look`, `add/currently-reading`, `fix/...`), open a PR to `main`; history is merged via PRs.
- Commit messages: short imperative sentence, capitalized, no prefix (e.g. "Rename Underlined section to Highlighted Reading").
- Commit or push only when asked.
