# Haris Aamir — Microsoft Copilot Trainer & AI Systems Engineer

**Live site → [skeletonclique2.github.io/consultationandtrainingbyharis](https://skeletonclique2.github.io/consultationandtrainingbyharis/)**

The professional site of Haris Aamir: hands-on **Microsoft 365 Copilot, Copilot Chat and Copilot Studio**
training for teams, from an engineer who builds production AI systems.

Instead of a CV, the site lets a visitor *experience* the training: watch Copilot work through real
workplace tasks, see how its output gets checked, follow a question through an AI system, and read
the training material itself.

---

## Contents

- [What's on the site](#whats-on-the-site)
- [Interactive features](#interactive-features)
- [Built with](#built-with)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [Editing the content](#editing-the-content)
- [Visitor details (Web3Forms)](#visitor-details-web3forms)
- [Deployment](#deployment)
- [Custom domain](#custom-domain)
- [Accessibility and performance](#accessibility-and-performance)
- [Search visibility](#search-visibility)
- [Contact](#contact)

---

## What's on the site

| Section | What it shows |
| --- | --- |
| **Introduction** | Name, role, the four training-focus areas (Microsoft 365 Copilot, Copilot Chat, Copilot Studio, Responsible use), key numbers and a way to get in touch. |
| **Copilot training** | A six-module programme: Copilot foundations, prompt engineering for work, Copilot in the flow of work, trust but verify, responsible AI & governance, Copilot Studio agents. Plus session format and teaching credentials. |
| **Copilot in action** | Six live workplace tasks: briefing a contract, questioning a spreadsheet, building a board update, catching up on a long thread, recapping a meeting, building an agent. |
| **Experience** | Career progression from 2022 to today, with each role, its dates and its outcomes. |
| **How I teach** | The five-step method, one concept explained at three levels, and answers to the questions every room asks. |
| **Engineering** | Two production AI systems you can step through, stage by stage. |
| **Library** | Four pieces of original training material: a session deck, a workflow guide, a practice workbook and a technical explainer. |
| **Contact** | Email and a "request a discussion" button. |

## Interactive features

- **Copilot task demos.** Pick a task: the prompt types itself, Copilot "thinks", and the answer streams
  in. Then **Scan for errors** sweeps the answer and highlights the phrases a trained eye would check
  (unsourced claims, stale dates, soft commitments turned into assignments), with a trainer's note.
- **Better prompt, explained.** A weak prompt and a useful one, with each part (audience, structure,
  boundaries, verification) highlighted on hover.
- **Follow the question.** Pick a system and watch a question travel through it, with what can go wrong
  and how it is caught at every stage.
- **One concept, three levels.** The same idea explained for a first-timer, a workplace user and an engineer.
- **The library.** Covers are open to everyone. Pages open after a visitor leaves their name and email,
  with page navigation, zoom and *Save as PDF*.
- **Penny, the assistant.** A friendly, scripted assistant that answers common questions about the
  training, experience and availability, links to the right section, and can pass a visitor's details on.
  It runs entirely in the browser: no AI model, no server, and it never invents answers.
- **Computer-vision touches.** The portrait resolves from a dithered image as you scroll and is revealed
  under a "flashlight" that follows the pointer. A tracking box follows the page and locks onto whatever
  is in focus.

## Built with

- [React 18](https://react.dev) + [Vite 5](https://vitejs.dev): front end only, no backend.
- [GSAP 3](https://gsap.com) with ScrollTrigger: scroll-linked motion.
- [Lenis](https://lenis.darkroom.engineering): smooth scrolling.
- [Web3Forms](https://web3forms.com): delivers visitor details to email without a server.
- Typefaces: Geist, Geist Mono and Instrument Serif (Google Fonts).
- Hosting: GitHub Pages, deployed by GitHub Actions.

## Run it locally

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install        # install dependencies
npm run dev        # start a local dev server with live reload
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Project structure

```
.
├── index.html                 # page shell, title, description, social preview, structured data
├── public/images/             # photographs
├── src/
│   ├── App.jsx                # page order
│   ├── config.js              # contact email and Web3Forms key
│   ├── data/                  # ALL the words on the site
│   │   ├── chapters.js        # intro, training, experience, teaching, engineering, contact
│   │   ├── workplace.js       # the six Copilot tasks and what the scan detects
│   │   ├── library.js         # the four publications, page by page
│   │   └── assistant.js       # Penny's topics, keywords and answers
│   ├── chapters/              # one component per section
│   ├── components/            # navigation, cursor, focus tracker, assistant, effects
│   ├── lib/                   # motion, dithering, visitor pass
│   └── styles/index.css       # the whole visual system
├── .github/workflows/deploy.yml   # builds and publishes to GitHub Pages
└── vite.config.js
```

## Editing the content

Every word lives in `src/data/`, so content changes rarely need code changes.

| To change… | Edit |
| --- | --- |
| Headline, role, badges, numbers | `opening` in `src/data/chapters.js` |
| Training modules and session format | `training` in `src/data/chapters.js` |
| Roles, dates and outcomes | `record` in `src/data/chapters.js` |
| Copilot tasks and their checks | `src/data/workplace.js` |
| Library documents | `src/data/library.js` |
| Penny's answers | `src/data/assistant.js` |
| Contact email | `src/config.js` |
| Colours, type, spacing | the `:root` block at the top of `src/styles/index.css` |

After editing, run `npm run build` to check, then push to `main` to publish.

## Visitor details (Web3Forms)

When a visitor opens the library, requests a discussion or leaves details with Penny, their name, email
and organisation are sent through Web3Forms to the inbox the access key was created with.

- The key is in `src/config.js`. Web3Forms keys are **public by design**: they can only deliver to that one inbox.
- To use a different key without editing code, create a `.env` file with `VITE_WEB3FORMS_KEY=your-key`,
  or add it as a repository variable and pass it to the build step in the workflow.
- Visitors are told what is collected and why. Nothing else is tracked; there is no analytics.

## Deployment

The site deploys automatically. Every push to `main` runs `.github/workflows/deploy.yml`, which installs,
builds and publishes `dist/` to GitHub Pages in about a minute. Progress is visible in the **Actions** tab.

To set it up in a new repository:

1. Push this folder to a **public** GitHub repository (GitHub Pages is free for public repositories).
2. Go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main`. The site appears at `https://<username>.github.io/<repository>/`.

All asset paths are relative (`base: './'` in `vite.config.js`), so the same build works at a subpath,
at the root of `<username>.github.io`, on a custom domain, or on Netlify, Vercel or Cloudflare Pages.

## Custom domain

1. Buy a domain (for example `harisaamir.com`).
2. In **Settings → Pages → Custom domain**, enter it and add the DNS records GitHub shows.
3. Tick **Enforce HTTPS** once the certificate is issued.
4. Update the three absolute URLs in `index.html` (`og:image`, `og:url`, `canonical`) to the new domain.

## Accessibility and performance

- Semantic headings, keyboard-reachable controls, visible focus and labelled dialogs.
- Motion respects **prefers-reduced-motion**: animation stops, and every piece of content stays visible.
- The custom cursor and tracking box only appear for mouse users; touch devices get the native experience.
- A single page with no backend, and one photograph loaded up front.

## Search visibility

`index.html` includes a descriptive title and meta description, Open Graph and Twitter card tags for
link previews, a canonical URL, and `schema.org/Person` structured data describing the role and areas of
expertise (Microsoft 365 Copilot, Copilot Chat, Copilot Studio, AI training, responsible AI).

## Contact

**Haris Aamir** · Microsoft Copilot Trainer & AI Systems Engineer
harisaamir20@gmail.com

---

© 2026 Haris Aamir. All rights reserved. The text, training material and photographs are not licensed for reuse.
