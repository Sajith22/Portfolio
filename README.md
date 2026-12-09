# Sajith Wickramasinghe — Portfolio

Personal portfolio of **Sajith Wickramasinghe**, a backend-focused software engineer and 4th-year Software Engineering undergraduate at SLIIT, Sri Lanka.

**Live site:** https://sajith22.github.io/Portfolio/

| Light | Dark |
|---|---|
| ![Portfolio in light theme](assets/screenshots/light.png) | ![Portfolio in dark theme](assets/screenshots/dark.png) |

## What's inside

- **About:** who I am and a "Now" card with what I'm currently building and learning
- **Skills:** grouped by area, and every one is used in a project on my GitHub
- **Selected work:**
  - **BidForge**, a real-time auction platform (Flutter app, NestJS API, React admin dashboard), with an architecture diagram
  - TalentMatch
  - MyFinance, an Android budget tracker
  - UniVax
  - a GCP Terraform CI/CD pipeline
  - the Angular + NestJS apps
  - **Recently updated on GitHub:** fills itself with repos you've pushed to lately
- **Experience & education:** independent projects, team work at SLIIT, community involvement
- **Blog:** Markdown posts, listed on the home page and at `/blog/`, with an RSS feed
- **CV download:** in the nav, the hero, the contact list and the footer
- **Contact:** a form that opens the visitor's email app with the message filled in

## Design

The theme is an **editorial, Swiss-style "engineering notebook"**:
- a strict grid with thin ruled lines and numbered sections
- one accent colour
- type in place of decoration: no gradients, glow or glass effects

Light and dark are designed as two separate palettes, not one inverted from the other:

| Token | Light | Dark |
|---|---|---|
| Background | `#F3F1EC` warm paper | `#121211` warm charcoal |
| Text | `#17171A` | `#ECEAE4` |
| Accent | `#D4470F` burnt orange | `#FF6B2C` |

**Fonts:**
- Space Grotesk for headings
- DM Sans for body text
- JetBrains Mono for labels

On a first visit the page follows the visitor's system theme. After they use the toggle, their choice is saved, and the page never flashes the wrong theme while loading.

## Tech

- Plain **HTML and CSS**, built by **Jekyll**, which GitHub Pages runs for free on every push. You don't need Ruby to publish.
- A small amount of vanilla JavaScript for the theme toggle, mobile menu, scroll reveal, local time and contact form
- GitHub Pages plugins: `jekyll-seo-tag`, `jekyll-sitemap`, `jekyll-feed`
- Font Awesome icons and Google Fonts, loaded from CDNs
- Respects `prefers-reduced-motion`

## Project structure

```
Portfolio/
├── _config.yml          # site name, URLs, social links, CV path
├── index.html           # home page content
├── _data/projects.yml   # project cards, earlier projects, repos to hide
├── .github/
│   ├── workflows/pages.yml       # builds and publishes the site, on push and daily
│   └── scripts/fetch-github.mjs  # saves live repo data to _data/github.json
├── blog/index.html      # list of all posts
├── _posts/              # published posts (Markdown)
├── _drafts/             # unpublished posts
├── _layouts/            # page shells: default, post
├── _includes/           # head (SEO tags), nav, footer, post row
├── assets/
│   ├── css/site.css     # all styles and theme colours
│   ├── js/site.js       # all scripts
│   ├── cv/              # your CV PDF
│   ├── favicon.svg
│   └── profile.jpg
├── robots.txt           # crawler rules (search engines and AI assistants)
└── llms.txt             # plain summary of the site for AI assistants
```

## Write a blog post

1. Create `_posts/YYYY-MM-DD-short-title.md`, for example `_posts/2026-12-10-nestjs-guards.md`.
2. Start it with front matter, then write Markdown:

   ```markdown
   ---
   title: "How I protect NestJS routes with Firebase tokens"
   description: "One or two sentences. Used in search results and link previews."
   tags: [NestJS, Security]
   ---

   Your post starts here. Code blocks with ```ts get syntax highlighting.
   ```

3. Commit and push. The post appears on the home page, the blog page, the RSS feed, the sitemap and `llms.txt`.

Keep unfinished posts in `_drafts/` (no date in the file name); they are not published. `_drafts/how-bidforge-closes-auctions.md` is a starter you can finish.

## Projects and live GitHub data

All project cards are in `_data/projects.yml`. Add, remove or reorder entries there.

Each build first fetches your public repos from GitHub (`.github/scripts/fetch-github.mjs`). The workflow runs every day at 06:00 Sri Lanka time as well as on every push, so the page stays current without edits:

- **"updated 7 Dec 2026"** appears on a card when its repo was pushed to in the last 7 days, and **★ stars** when it has any.
- **Live button:** a project with no live link gets one from its repo's **Website** field on GitHub (repo page → ⚙ next to *About*).
- **Recently updated on GitHub:** lists repos pushed to in the last 30 days (`recent_days`) that aren't already on the page. Add a repo name to `hidden_repos` to keep it off. The list hides itself when it's empty.
- `llms.txt` and the home page's structured data include the same dates and languages.

To refresh right away: **Actions → Build and deploy to GitHub Pages → Run workflow**. If GitHub can't be reached, the site still builds, without the live data.

## CV

Save your CV as `assets/cv/Sajith-Wickramasinghe-CV.pdf`. To use a different file name, change `cv:` in `_config.yml`.

## SEO and GEO

- **SEO:** every page gets a title, description, canonical URL, Open Graph and X card tags, and JSON-LD from `jekyll-seo-tag`. The home page also has `ProfilePage`/`Person` structured data (`_includes/head.html`). `sitemap.xml` is generated.
- **GEO** (being found and quoted by ChatGPT, Claude, Perplexity and Google AI Overviews): the `Person` data, `llms.txt`, and plain factual text on the page. Clear, specific blog posts help most.
- After deploying, add the site to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters) (Bing powers ChatGPT search), and submit `https://sajith22.github.io/Portfolio/sitemap.xml`. Put Google's verification code in `_config.yml` under `webmaster_verifications`.

## Run locally

Publishing needs nothing installed. To preview, start Docker Desktop and run `./preview.ps1`. It fetches the GitHub data (if Node is installed), then serves the site. Or by hand:

```sh
node .github/scripts/fetch-github.mjs   # optional: live GitHub data
docker run --rm -p 4000:4000 -v "$PWD:/site" -w /site ruby:3.3   bash -c "gem install github-pages webrick --no-document && jekyll serve --drafts --host 0.0.0.0"
```

Then open http://localhost:4000/Portfolio/.

## Customize

- **Photo:** replace `assets/profile.jpg` and keep the same name. A portrait (4:5) image fits the frame best.
- **Colours:** edit the CSS variables in the `[data-theme="light"]` and `[data-theme="dark"]` blocks at the top of `assets/css/site.css`.
- **Content:** each home-page section in `index.html` is marked with a comment such as `<!-- ═════════ PROJECTS ═════════ -->`. Projects are in `_data/projects.yml`.

## Deploy

One-time: go to **Settings → Pages** and set **Source** to **GitHub Actions**. After that, `.github/workflows/pages.yml` builds and publishes the site on every push to `main` and once a day.

## Contact

- Email: [sajithlk22@gmail.com](mailto:sajithlk22@gmail.com)
- LinkedIn: [sajithwickramasinghe](https://www.linkedin.com/in/sajithwickramasinghe)
- GitHub: [@Sajith22](https://github.com/Sajith22)
