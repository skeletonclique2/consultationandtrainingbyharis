# Haris Aamir — Microsoft Copilot Trainer & AI Systems Engineer

React + Vite, front end only. Motion by GSAP + Lenis. Visitor details are delivered by Web3Forms.

```bash
npm install
npm run dev       # local development
npm run build     # production build into dist/
npm run preview   # serve the build on http://localhost:4173
```

## Going live on GitHub Pages (free)

GitHub Pages is free for public repositories. The site is already set up for it:
`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. Create a GitHub account (free) at https://github.com/signup.
2. Create a new **public** repository. Two naming options:
   - `yourusername.github.io` → the site lives at `https://yourusername.github.io/`
   - any other name, e.g. `haris` → `https://yourusername.github.io/haris/`
3. In this folder, push the code:
   ```bash
   git add -A
   git commit -m "Haris Aamir profile site"
   git remote add origin https://github.com/yourusername/REPO.git
   git push -u origin main
   ```
4. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. Wait about a minute (watch the **Actions** tab). The site is live at the address above.

### Custom domain (optional, about $10/year for the domain)
Buy a domain (e.g. harisaamir.com), then in **Settings → Pages → Custom domain** enter it and follow
GitHub's DNS instructions. Afterwards, update `og:image` in `index.html` to the full URL
(`https://harisaamir.com/images/haris-office.jpg`) so link previews show the photo.

## Visitor details (Web3Forms)
The library, “Request a discussion” and the assistant send name, email and organisation to the inbox
the Web3Forms access key was created with. The key is in `src/config.js`; it is public by design
(it can only send to that inbox). To use a different key, set `VITE_WEB3FORMS_KEY` in a `.env` file.

## Where things live
- `src/data/chapters.js` — hero, training programme, experience, teaching, engineering, contact copy.
- `src/data/workplace.js` — the six Copilot tasks and their detections.
- `src/data/library.js` — the four publications, page by page.
- `src/data/assistant.js` — Penny, the scripted assistant.
- `src/chapters/` — one component per section; `src/components/` — nav, cursor, tracker, assistant.
