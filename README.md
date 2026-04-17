# Ariadna — Personal Portfolio (Static)

Pure HTML / CSS / JavaScript. No build step. Ready for GitHub Pages.

## Files
- `index.html` — markup and SEO meta
- `styles.css` — design system (CSS variables) + light/dark themes
- `script.js` — i18n (EN/ES), theme toggle, scroll reveal, project rendering

## Run locally
Just open `index.html` in a browser, or:
```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deploy to GitHub Pages
1. Create a new GitHub repo (e.g. `ariadna-portfolio`).
2. Copy `index.html`, `styles.css`, `script.js` into the repo root.
3. Commit & push to the `main` branch.
4. In the repo: **Settings → Pages**.
5. Source: **Deploy from a branch** → Branch: **main** / **/(root)** → Save.
6. After ~1 minute your site is live at:
   `https://<your-username>.github.io/<repo-name>/`

### Custom domain (optional)
Add a `CNAME` file containing your domain, then configure your DNS:
- `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- or `CNAME` → `<your-username>.github.io`

## Adding a new project
Edit `script.js` → the `projects` array, and add matching `pN.title` / `pN.desc` keys
to both `translations.en` and `translations.es`.
