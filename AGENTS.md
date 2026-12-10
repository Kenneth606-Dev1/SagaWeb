<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Heritage content (chapters, stations, instruments, YouTube links) lives only in `src/data/heritageData.ts`; components never hard-code it. Why: one place to edit copy and links.
- The horizontal journey is driven by `src/components/heritage/JourneyEngine.tsx`: one rAF lerp loop that writes transforms and CSS variables straight to the DOM, never React state per frame. Why: 60fps. Read `progressRef` / `velocityRef` from `useJourney()` for new scroll-linked effects.
- Elements opt into engine effects with data attributes: `data-parallax` (speed factor), `data-skew`, `data-anchor` (jump target), `data-chapter`, `data-zone`, `data-cursor` (cursor label). Why: effects stay declarative and measured in one pass.
- Surface colours come from `--t1` / `--t2` through `color-mix` in `src/styles.css` (`bg-surface`, `text-ink`, `border-line`, `text-accent-ink`); never interpolate colours in JS. Why: palette stays in the design tokens.
- Each tab is its own route (`/`, `/dau-truong`). Why: shareable and server-rendered.
- The dragon (`src/components/HorizontalDragon25D.tsx`) is two fixed canvases at z-5 and z-30 around the track (z-10); it reads `scrollRef` / `velocityRef` / `trackRef` from `useJourney()` and measures `[data-station]` cards for ripples. Why: weaving behind and in front of cards without touching the engine loop.
