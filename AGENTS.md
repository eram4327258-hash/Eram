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

## Portfolio (ERAM)
- The site is one page in src/routes/index.tsx; all DOM effects (smooth scroll via lenis, cursor, reveals, lightbox, game HUD, SFX) live in src/lib/portfolio-fx.ts, started from a single useEffect. Why: ported from a vanilla HTML/JS site; keeping effects imperative avoids re-render cost on every frame.
- Portfolio styles live in src/portfolio.css (imported by src/styles.css); palette vars must not reuse shadcn token names (--card, --ring, --border…). Why: styles.css :root redefines them later and silently overrides.
- Hidden "before animation" states are scoped under html.anim, which JS adds. Why: the page stays readable if scripts fail.
- Clipped elements are revealed by observing a wrapper, not themselves. Why: IntersectionObserver reports fully clip-path'd elements as not intersecting.
- Photos and the Construct 3 game are static files in public/assets and public/game. Why: the game loads its own relative files inside an iframe.
- Portfolio palette is dark throughout (no pale/cream section backgrounds) and declares color-scheme: dark. Why: owner found light sections unreadable; prevents mobile browsers auto-darkening buttons.
- .pill hover fills use background-size, never a ::before layer. Why: a pseudo layer hid button labels on the owner's phone.
- Hero decoration is a camera viewfinder, not abstract shapes. Why: owner rejected random shapes in the opening.
