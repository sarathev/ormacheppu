# ഓർമ്മച്ചെപ്പ് · Ormacheppu

A memory box of old Kerala: movies, habits, games, instruments, devices and magazines.
Built with [Astro](https://astro.build). Every page is plain HTML, so hosting is free.

---

## Run it on your computer

```powershell
npm install
npm run dev
```

Open http://localhost:4321. The page reloads by itself when you save a file.

---

## Add a new memory (the main thing you'll do)

1. Create a Markdown file in the right folder, for example
   `src/content/entries/games/goli-kali.md`.
2. Copy this template to the top of the file:

```markdown
---
title: "Goli Kali"
title_ml: "ഗോലി കളി"
category: games          # cinema | habits | games | instruments | devices | magazines
decade: "1980s"          # 1960s | 1970s | 1980s | 1990s | 2000s
year: 1985               # optional
summary: "One or two lines shown on the card."
didYouKnow: "Optional fun fact shown in a gold box."
image: /images/games/goli-kali.jpg     # optional, put the file in public/images/games/
image_credit: "Photo: your name, place" # optional
tags: ["marbles", "outdoor"]
---
Write the story here. Use ## for sub-headings, - for bullet points,
**bold**, and > for a quote.
```

3. Save. The new page appears automatically in its category, on the timeline and on the home page.

The file name becomes the web address: `goli-kali.md` turns into `/games/goli-kali/`.

**Photos:** use your own photos, family photos you have permission for, or freely licensed
images (Wikimedia Commons), and always fill in `image_credit`. Resize them to about 1200px wide
before adding them. Entries without a photo get an illustrated placeholder.

---

## Where to change things

| What | File |
|---|---|
| Site name, tagline, categories, colours | `src/site.ts` |
| Colours, fonts, the overall look | `src/styles/global.css` |
| Header, footer, menu | `src/layouts/Base.astro` |
| Home page | `src/pages/index.astro` |
| Quiz questions | `src/pages/quiz.astro` (the `questions` list at the top) |
| About and takedown text | `src/pages/about.astro` |
| Your real domain | `astro.config.mjs` (`site:`) |

---

## Turn on the "Share a memory" form

The site is static, so the form needs a free form service to receive the submissions:

1. Sign up at [Formspree](https://formspree.io) (or Tally or Getform) and create a form.
2. Copy its endpoint URL, for example `https://formspree.io/f/abcdwxyz`.
3. Paste it into `submitEndpoint` in `src/site.ts`.

Submissions will arrive in your email. Turn the good ones into new Markdown entries.

---

## Put it on the internet (free, with Cloudflare Pages)

### 1. Put the code on GitHub

Create an empty repository called `ormacheppu` on github.com, then in this folder run:

```powershell
git init
git add .
git commit -m "First version of Ormacheppu"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ormacheppu.git
git push -u origin main
```

### 2. Connect Cloudflare Pages

1. Sign in at https://dash.cloudflare.com.
2. Go to **Workers & Pages → Create → Pages → Connect to Git** and choose the `ormacheppu` repository.
3. Set the framework preset to **Astro**, the build command to `npm run build` and the output directory to `dist`.
4. Click **Save and Deploy**. A minute later the site is live at `ormacheppu.pages.dev` (or a similar address).

From then on, every `git push` updates the live site automatically.

### 3. Use your own domain (optional, about ₹700–1,200 a year)

1. Buy a domain, for example `ormacheppu.in`, from Cloudflare Registrar, Namecheap or GoDaddy.
2. In your Pages project, open **Custom domains → Set up a domain** and follow the steps. HTTPS is set up for you.
3. Update `site:` in `astro.config.mjs` to the new address and push again.

Netlify and Vercel work the same way if you prefer them: connect the repository, use the build command `npm run build` and the output folder `dist`.

---

## Ideas for next steps

- **Search:** add [Pagefind](https://pagefind.app) for search across every memory.
- **Comments:** add [Giscus](https://giscus.app), which keeps comments in GitHub Discussions.
- **Analytics:** turn on Cloudflare Web Analytics in the Pages dashboard. It needs no cookie banner.
- **More content:** aim for 8–10 memories per category before you share the site widely.
- **Full Malayalam:** the menu and headings already switch language. You could add `body_ml` content later for full Malayalam stories.
