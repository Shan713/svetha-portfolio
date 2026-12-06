# SVAN — Svetha's portfolio

A camera-themed portfolio for knitwear designer Svetha.

- **Code:** https://github.com/Shan713/svetha-portfolio
- **Live site:** https://svetha-portfolio.vercel.app

Built with Next.js 16, Tailwind CSS v4, GSAP and Motion.

---

## 1. Set up (once)

Install **Node.js 22 LTS** (any version from 20.9 up works) and **Git**, then:

```powershell
git clone https://github.com/Shan713/svetha-portfolio.git
cd svetha-portfolio
npm install
```

## 2. Run it locally

```powershell
npm run dev
```

Open http://localhost:3000. The page reloads automatically when you save a file.

## 3. Where to change things

| To change | Edit |
|---|---|
| Name, role, bio, education, experience, skills, software, the SVAN logo text, the Vision text, contact details | `src/content/site.ts` |
| Project titles, descriptions, facts and boards; project cover photos (the `covers` list near the bottom) | `src/content/projects.ts` |
| Images | `public/images/` (`frames/` = film-roll pictures, `projects/` = boards, `photos/`, `logo/`) |
| Colours and fonts | `src/app/globals.css` (the `@theme` block at the top) |
| Each section's layout | `src/components/` (`home`, `profile`, `projects`, `vision`, `contact`) |
| A project's full page | `src/app/projects/[slug]/page.tsx` |

### Adding a project cover photo

The cover shows on the top film roll and fills the page when the project opens.

1. Save the image as `public/images/covers/<project-name>.webp`. Use a landscape photo, 4:3 or wider.
   Project names: `phase-one`, `found-and-crafted`, `blooming-bonbons`, `seom-story`,
   `analogue-nostalgia`, `magical-play`, `the-art-of-becoming`.
2. In `src/content/projects.ts`, add a line to `covers` with the image's real width and height:

   ```ts
   "phase-one": { src: "/images/covers/phase-one.webp", w: 1600, h: 1200 },
   ```

Until a cover is added, a project uses its first film frame.

## 4. Check nothing is broken

```powershell
npm run lint
npm run build
```

Both should finish without errors.

## 5. Save to GitHub

```powershell
git add -A
git commit -m "Describe the change"
git push
```

Pushing needs write access to the repo. Ask the owner to add you as a collaborator,
or fork the repo and open a pull request.

## Good to know

- **Fonts:** headings use F1.8 by Sora Sagano (free, SIL Open Font License; files and licence in
  `src/app/fonts/`). Body text uses Futura if the computer has it, otherwise Jost.
- **Theme:** the colour named `ink` is the light paper background, and `pearl` is the black text and lines.
  `carbon`, `snow` and `film` are for parts that stay dark, such as the film strips.
- **Placeholder text:** the Polaroid caption "svetha, between fittings" in `site.ts` is still a placeholder.
- **Live site:** it's deployed from the owner's Vercel account. A push only updates the live site
  if the repo is connected in Vercel (project Settings → Git); otherwise the owner redeploys.
