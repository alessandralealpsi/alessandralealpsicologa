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

- Netlify hosting: `netlify.toml` builds a static prerendered export into `dist/client` (vite.config.ts disables nitro and prerenders `/` and `/sitemap.xml` when NETLIFY/STATIC_EXPORT is set). Why: Netlify returned 500 for the server build; Lovable builds stay unchanged.
