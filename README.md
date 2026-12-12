# Weekly Faith

Free, independent Catholic pages for the Sunday Mass readings, published at [weeklyfaith.org](https://weeklyfaith.org). Maintained by Gregg Froelich.

Each week there is a fresh page on the coming Sunday: short summaries in plain words, talking points for faith, family, and work, a note on how the readings connect, one challenge, and a tap-to-answer trivia game. Holy days and feasts for the next 45 days are listed on the home page and the Men's Group page. Anyone can follow it. The site names no parish and no diocese.

The site is plain HTML, CSS, and JavaScript, with no build step. GitHub Pages serves the root of `main`. `CNAME` sets the apex domain `weeklyfaith.org` (`www.weeklyfaith.org` is a DNS alias). `.nojekyll` tells GitHub Pages to publish the files as they are.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page. The welcome and the this-week card stay put. The card is filled from `js/data.js`. A link goes to the Men's Group page. |
| `js/data.js` | Groups, weeks, and an empty `churches` list for a later church picker. |
| `js/holydays.js` | Holy days and feasts. The home page and the Men's Group page show today through the next 45 days. |
| `css/site.css` | Shared styles. Accent color follows `data-accent` on `<body>`. |
| `js/trivia.js` | The trivia game. It reads the JSON block on the week page and shuffles each question's choices on load. |
| `mens/index.html` | Men's Group page. Lists that group's weekly pages from `js/data.js`, newest first. |
| `mens/2026-12-13/` | Men's Group study for Gaudete Sunday, December 13, 2026. |
| `template/week.html` | Copy-and-fill template for the next week. Not a public study page. |

## Add a new week

1. Copy `template/week.html` to `{group-slug}/{YYYY-MM-DD}/index.html`.
   Example: `mens/2026-12-20/index.html`.
   Keep the page two folders below the site root so the asset links resolve. The template uses `__ROOT__` for that (`../..`).
2. Search the copy for `__` and replace every token. Then delete the template banner and the `noindex` meta tag.
3. Write summaries in your own words. Cite the readings. Do not paste the Scripture text. The link between the readings intro and the citation boxes should read "Read the full readings at USCCB" and point at that Sunday's USCCB page (the date is in the URL, like `https://bible.usccb.org/bible/readings/122026.cfm`).
4. If the Sunday has a traditional name (Gaudete, Laetare, and others), keep the "About this Sunday's name" block in the hero. It starts collapsed; the button opens it. If the Sunday has no traditional name, delete that block and the Name link in the on-this-page nav. Do not add a holy-days section to the week page.
5. Set `data-accent` to the liturgical color:
   - `violet` — Advent
   - `rose` — Gaudete Sunday or Laetare Sunday
   - `white` or `gold` — Christmas and other feast days (both use a gold accent so the text stays readable)
   - `green` — Ordinary Time
   - `red` — Pentecost, Palm Sunday, martyrs
6. Put the trivia questions in the JSON block. Each object needs `prompt`, `options` (four strings), `answer` (the index of the correct option in that list, starting at 0), `explanation`, and `cite`. `js/trivia.js` shuffles the choices on every page load and re-letters them, so the stored order is not what players see.
7. Add one object to the `weeks` array in `js/data.js`:

```js
{
  id: "2026-12-20-mens",
  group: "mens",
  date: "2026-12-20",
  path: "mens/2026-12-20/index.html",
  title: "Fourth Sunday of Advent",
  sunday: "Fourth Sunday of Advent",
  lectionaryYear: "B",
  season: "advent",
  seasonLabel: "Advent",
  accent: "violet",
  summary: "One or two sentences in plain words.",
  readings: "Book · Book · Book · Book"
}
```

`date` is the Sunday, `YYYY-MM-DD`. `path` is relative to the site root and must point at that week's `index.html`. `group` must match a group `id`.

The home page treats the coming Sunday (or today, when today is Sunday) as "this week."

The group landing pages follow America/Chicago. At Monday 00:00 there, the current week becomes the coming Sunday. On Sunday itself, that Sunday stays current. A page whose date is today, such as Christmas, is featured ahead of the coming Sunday. Otherwise the page features the coming Sunday. Upcoming then shows the next two Sundays and any weekday feast that falls before that second Sunday, including a holy day still ahead that sits between today and the featured Sunday. Past weeks are dates already behind today, newest first, up to three. You do not edit those lists by hand.

A weekly job adds one new week each Monday at 2:00 a.m. Chicago time. By hand or by that job, do steps 1 and 7: create `mens/YYYY-MM-DD/index.html` from the template, and add one object to `weeks` in `js/data.js`.

Optional: update the `<noscript>` link in `index.html` so a browser with JavaScript turned off still reaches the newest page.

8. Add the new URL to `sitemap.xml`.

## Add a holy day

Add one object to the `days` array in `js/holydays.js`:

```js
{
  date: "2027-02-10",
  title: "Ash Wednesday",
  note: "Lent begins. Not a Holy Day of Obligation",
  obligation: false
}
```

`date` is `YYYY-MM-DD`. Set `obligation` to `true` only for a US Holy Day of Obligation. The home page and the Men's Group page list entries from today through `windowDays` (45). You do not copy the list onto those pages. Check the date against the USCCB liturgical calendar before you add it.

## Add a new group

1. Add an object to `groups` in `js/data.js`:

```js
{
  id: "example",
  name: "Example Group",
  slug: "example",
  status: "live",
  description: "Who the page is for, in one or two sentences."
}
```

`id` and `slug` stay lowercase, with hyphens. The folder name is the slug. `status` is `"live"` when the group has a landing page. Set `hidden: true` to keep a group in the file without showing it.

2. Copy `mens/index.html` to `{slug}/index.html`. Set `data-group` to the group `id`, and point the intro at that group. `data-root` stays `..` while the page lives one folder down.
3. Add a card on the home page that links to `{slug}/index.html`.
4. When the first study is ready, create `{slug}/{YYYY-MM-DD}/index.html` from the week template, and add a week whose `group` is that `id`. The landing page picks it up from `js/data.js`.

## A church picker later

`churches` in `js/data.js` is an empty array on purpose. The home page already looks for it. To offer a church picker without rewriting the pages, add entries shaped like `{ id, name, groups: ["mens"] }`. A week can set `church: "that-id"` so it only appears for that church. Weeks with no `church` stay public. The choice is stored in the browser under `weeklyfaith.church`.

Do not put a real parish or diocese name in the repo while this site is the independent Weekly Faith resource.

## Editorial rules

- Do not name a parish, a diocese, or a parish website.
- Do not paste Scripture. Cite the passage and summarize it in your own words.
- Keep the footer disclaimer on every page. It states that Weekly Faith is independent, points to bible.usccb.org for the full readings, and names the Catechism of the Catholic Church. The privacy line next to it names GoatCounter.
- Keep the GoatCounter count script just before `</body>`. `template/week.html` already has it, so a new week does too.
- Keep the tone plain enough to read out loud in a group.

## Page views

Page views are counted with [GoatCounter](https://www.goatcounter.com/) at `weeklyfaithmen.goatcounter.com`. The script lives in the footer area of every HTML page and in `template/week.html`, immediately before `</body>`. The short privacy note sits in that same footer, beside the disclaimer.

## Publish

Merge to `main`. GitHub Pages serves that branch from the repository root. DNS for `weeklyfaith.org` and `www.weeklyfaith.org` already points at GitHub Pages.
