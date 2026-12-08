/* Weekly Faith catalog.
 *
 * The home page reads this file. Add a group or a week here, then add the
 * week's HTML page. You do not have to rewrite the home page.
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
      description: "A weekly study for men: the Sunday readings in plain words, talking points for home and work, and a short trivia game."
    },
    {
      id: "womens",
      name: "Women's Group",
      slug: "womens",
      status: "soon",
      description: "A weekly study for women, on the same Sunday readings."
    },
    {
      id: "couples",
      name: "Couples",
      slug: "couples",
      status: "soon",
      description: "A weekly page for couples to read and talk about together."
    },
    {
      id: "young-adults",
      name: "Young Adults",
      slug: "young-adults",
      status: "soon",
      description: "A weekly page for young adults."
    },
    {
      id: "youth",
      name: "Youth",
      slug: "youth",
      status: "soon",
      description: "A weekly page for youth groups."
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
