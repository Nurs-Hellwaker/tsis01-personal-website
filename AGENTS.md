# Project guidance

## Scope

Maintain a single-page university student portfolio served as static files from InfinityFree’s `htdocs/`. Use only the supplied biographical facts, public email address, and GitHub URLs. Keep private contact or academic details, tracking, analytics, and secrets out of the site.

## Coding conventions

- Use semantic HTML, custom CSS with variables, and vanilla JavaScript. Keep internal asset paths relative and use the pinned CDN GSAP and ScrollTrigger only for optional animation.
- Keep each scene readable with reduced motion, scripts disabled, or a failed CDN request. Keep chapter photographs local, reserve their layout space, and update the credits when replacing a photo.
- Keep headings and landmarks semantic. Label navigation and icon-only controls, preserve visible keyboard focus, and use meaningful alt text for informative images. Hide decorative artwork from assistive technology.
- Respect `prefers-reduced-motion`. Keep the English content and navigation available if scripts are disabled.

## Localization

- Save files as UTF-8. Use `kk`, `ru`, and `en` as locale IDs. The visible language buttons use KZ, RU, and EN with native-language accessible names.
- Maintain matching keys in `js/i18n.js`. Use `data-i18n` for text and `data-i18n-label` for accessible labels. Keep English fallback copy in `index.html` in sync with the English dictionary.
- Localize the name, labels, privacy notice, title, and meta description. Preserve brand names, URLs, numeric dates, and contact handles as appropriate.
- Keep section IDs language-neutral. Preserve the visitor’s current section when switching languages, update `html[lang]`, and retain the selected language if browser storage is available.

## Acceptance criteria

- The three languages render completely, including Kazakh Cyrillic, title, meta description, and accessible labels. Switching requires no navigation or reload.
- The page fits narrow and wide screens. Keyboard users can open the mobile navigation, follow a link, and dismiss it with Escape. Both themes maintain legibility and visible focus.
- The site shows the supplied education dates, all five subjects, both projects, four interests, study plans, and contact links. The footer includes the visitor privacy notice.
- Every local asset and section anchor resolves. GitHub links and `mailto:` use the supplied destinations. The page can be served over HTTPS by uploading its runtime files as-is.
