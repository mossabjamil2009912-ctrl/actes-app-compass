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

- Show the launcher as a single icon grid only: no view switch, no cards layout, and no "icons"/"cards" labels.
- Keep app entries in one browser-safe launcher module so the listing and destinations stay consistent.
- Do not add search boxes or category filter strips to the launcher; the user asked for the full app list shown directly.
- Serve the launcher wordmark through an asset pointer and derive the local favicon from the same source so branding stays consistent without storing full-size binaries in the repository.
- Store dedicated app icon asset URLs in the shared launcher entries; the grid shows that artwork directly.
- App entries use separate semantic articles and launch links, not nested interactive wrappers, so launch actions stay separate from preview content.
- Each app entry exposes a separate launch-variant Button link within its article so opening an app is visible without making the article interactive.
- Installability is manifest-only (public/manifest.webmanifest, icons via asset pointers); no app-shell service worker, so previews never serve stale caches.
