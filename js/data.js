/* Weekly Faith catalog.
 *
 * The home page and each group landing page read this file. Add a week here,
 * then add the week's HTML page. The group page lists it. You do not rewrite
 * the list by hand.
 *
 * churches is reserved for a later "pick your church" layer. Leave it empty.
 * This site names no parish and no diocese. When a church list is added,
 * each entry looks like { id, name, groups: ["mens"] }. A week may set
 * church: "that-id" to show only for that church. Weeks with no church stay
 * available to everyone. site.js already filters on the choice saved under
 * the localStorage key "weeklyfaith.church".
 */
window.WEEKLY_FAITH = {
  name: "Weekly Faith",
  url: "https://weeklyfaith.org",
  churches: [],
  groups: [
    {
      id: "mens",
      name: "Men's Group",
      slug: "mens",
      status: "live",
      description: "A weekly study for men: the Sunday readings in plain words, talking points for home and work, and a short trivia game.",
      landing: "mens/index.html"
    }
  ],
  weeks: [
    {
      id: "2026-12-13-mens",
      group: "mens",
      date: "2026-12-13",
      path: "mens/2026-12-13/index.html",
      title: "Gaudete Sunday",
      sunday: "Third Sunday of Advent",
      lectionaryYear: "B",
      season: "advent",
      seasonLabel: "Advent",
      accent: "rose",
      traditionalName: "Gaudete",
      summary: "Joy runs through every reading. Isaiah is clothed in salvation, Mary rejoices in God her Savior, Paul says to rejoice always, and John the Baptist points to the light.",
      readings: "Isaiah 61 · Luke 1 · 1 Thessalonians 5 · John 1"
    }
  ]
};
