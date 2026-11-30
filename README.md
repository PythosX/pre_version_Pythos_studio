# This is Pre Release of Pythos Studio

# Technical Blog Studio

Static site (HTML/CSS/vanilla JS).
No build step, no backend. Deploys straight to Vercel (Framework Preset: **Other**, build command blank).

## Run locally
The site loads JSON with `fetch`, so open it through a server, not by double-clicking:
`python3 -m http.server 8000` → http://localhost:8000

## Add a new blog
1. Copy `blogs/example-new-blog/` and rename the folder to your slug (e.g. `how-to-use-ai-tools`).
2. Edit `article.json` (title, description, category, tags, coverImage, publishedDate `YYYY-MM-DD`, readingTime, featured, language). `slug` is taken from the folder name.
3. Write the article in `content.html` (h2/h3, p, ul/ol, img, pre/code, table, blockquote, a).
4. Put images in the folder's `images/` and reference them as `images/photo.webp`.
5. Add the slug to `blogs/index.json`.
6. `git add . && git commit -m "New article" && git push` — Vercel redeploys automatically.

It then appears on the homepage, archive, search, topic filters and related articles. Only one article should have `"featured": true`; the newest wins otherwise. Broken or invalid articles are skipped (see the browser console).

## Before launch
- Replace `https://pythos-studio.vercel.app` in HTML, `sitemap.xml`, `robots.txt` with your real domain.
- Replace `hello@example.com` in `contact.html`, and the GitHub/social links in `assets/js/main.js`.
- Newsletter: the form validates only. Connect a provider (Buttondown, Mailchimp, ConvertKit…) in `assets/js/blogs.js`.
- Topics: category matching is by text (e.g. "Web Development" matches "Development"). Edit `TOPICS` in `blogs.js` to change them.
