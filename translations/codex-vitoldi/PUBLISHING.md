# Publishing Guide

This project is a static website and can be published on GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any static host.

## 1) Preflight validation

Run checks before every publish:

```bash
python3 translations/codex-vitoldi/validate_publish_ready.py
```

This validates:

- all `viewer.html` page references
- all scan image references
- JSON correctness of every `mailmeta` block
- expected page range (`page-062.md` to `page-110.md`)

## 2) Local smoke test

From repo root:

```bash
python3 -m http.server 8000
```

Open:

- `http://localhost:8000/translations/codex-vitoldi/`

Verify quickly:

- page navigation works
- EN/RU toggle works
- map renders
- scans display or fall back to Polona links

## 3) Deploy options

### GitHub Pages

If publishing from this repository root, use:

- branch: `main` (or your default branch)
- folder: `/ (root)`

Public URL path will be:

- `/translations/codex-vitoldi/`

### Netlify / Vercel / Cloudflare Pages

Set publish directory to repository root.  
The subproject will be available at:

- `/translations/codex-vitoldi/`

## 4) Post-deploy checklist

- Open `/translations/codex-vitoldi/` (not `viewer.html` directly)
- Deep-link test: `?page=99` works
- Browser console has no hard errors
- Verify at least 3 random pages with map points and translations
