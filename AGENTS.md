<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Bundle the invitation's custom name font locally with its license and load it through CSS @font-face; this keeps the same lettering available without relying on a third-party font stylesheet.
- Preload the invitation name font and reveal its text only after document.fonts.load resolves with a loaded face; this prevents fallback lettering flashes without shifting the layout.
- RSVP inserts are public but reads require the protected admin role; only the verified owner email receives that role through an Auth lifecycle trigger, never user-editable metadata.
- The confirmations page reads through the browser Cloud client under RLS and offers passwordless email access; guest form submission must only show success after the insert succeeds.
