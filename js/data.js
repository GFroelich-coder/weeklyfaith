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
    },
    {
      id: "womens",
      name: "Women's Group",
      slug: "womens",
      status: "live",
      description: "A weekly study for women: the Sunday readings in plain words, talking points for home, prayer, and work, and a short trivia game.",
      landing: "womens/index.html"
    },
    {
      id: "young-adults",
      name: "Young Adults",
      slug: "young-adults",
      status: "live",
      description: "A weekly study for ages 15–25, in high school, college, or the first years of adult life: the Sunday readings in plain words, real joys and struggles, and a short trivia game.",
      landing: "young-adults/index.html"
    },
    {
      id: "couples",
      name: "Couples",
      slug: "couples",
      status: "live",
      description: "A weekly study for couples young and old: the Sunday readings in plain words, the life of a shared home, and a short trivia game.",
      landing: "couples/index.html"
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
    },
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
      summary: "God promises David a house and a son whose throne will last. Mary hears she will bear Jesus and gives her yes.",
      readings: "2 Samuel 7 · Psalm 89 · Romans 16 · Luke 1"
    },
    {
      id: "2026-12-25-mens",
      group: "mens",
      date: "2026-12-25",
      path: "mens/2026-12-25/index.html",
      title: "Christmas",
      sunday: "The Nativity of the Lord",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      traditionalName: "Christmas",
      badge: "Holy Day of Obligation",
      summary: "Mass during the Day. A messenger announces peace, the psalm says the whole earth has seen God's saving power, and John says the Word became flesh.",
      readings: "Isaiah 52 · Psalm 98 · Hebrews 1 · John 1"
    },
    {
      id: "2026-12-27-mens",
      group: "mens",
      date: "2026-12-27",
      path: "mens/2026-12-27/index.html",
      title: "The Holy Family",
      sunday: "The Holy Family of Jesus, Mary and Joseph",
      lectionaryYear: "B",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "The feast holds up the household of Jesus, Mary, and Joseph, and calls a Christian home a domestic church.",
      readings: "Sirach 3 · Psalm 128 · Colossians 3 · Luke 2"
    },
    {
      id: "2027-01-01-mens",
      group: "mens",
      date: "2027-01-01",
      path: "mens/2027-01-01/index.html",
      title: "Mary, Mother of God",
      sunday: "Mary, the Holy Mother of God",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      badge: "Holy Day of Obligation",
      summary: "On the octave of Christmas, the priestly blessing asks for peace, Paul says the Son was born of a woman, and the child receives the name Jesus.",
      readings: "Numbers 6 · Psalm 67 · Galatians 4 · Luke 2"
    },
    {
      id: "2027-01-03-mens",
      group: "mens",
      date: "2027-01-03",
      path: "mens/2027-01-03/index.html",
      title: "The Epiphany",
      sunday: "The Epiphany of the Lord",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "Nations come to the light. The magi find the child with Mary his mother and offer their gifts.",
      readings: "Isaiah 60 · Psalm 72 · Ephesians 3 · Matthew 2"
    },
    {
      id: "2027-01-10-mens",
      group: "mens",
      date: "2027-01-10",
      path: "mens/2027-01-10/index.html",
      title: "The Baptism of the Lord",
      sunday: "The Baptism of the Lord",
      lectionaryYear: "B",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "Jesus is baptized in the Jordan. The Spirit descends, and the Father calls him the beloved Son.",
      readings: "Isaiah 42 · Psalm 29 · Acts 10 · Mark 1"
    },
    {
      id: "2026-12-13-womens",
      group: "womens",
      date: "2026-12-13",
      path: "womens/2026-12-13/index.html",
      title: "Gaudete Sunday",
      sunday: "Third Sunday of Advent",
      lectionaryYear: "B",
      season: "advent",
      seasonLabel: "Advent",
      accent: "rose",
      traditionalName: "Gaudete",
      summary: "Joy runs through the readings. Isaiah is clothed in salvation, Mary sings the Magnificat, Paul says rejoice always, and John points to the light.",
      readings: "Isaiah 61 · Luke 1 · 1 Thessalonians 5 · John 1"
    },
    {
      id: "2026-12-20-womens",
      group: "womens",
      date: "2026-12-20",
      path: "womens/2026-12-20/index.html",
      title: "Fourth Sunday of Advent",
      sunday: "Fourth Sunday of Advent",
      lectionaryYear: "B",
      season: "advent",
      seasonLabel: "Advent",
      accent: "violet",
      summary: "God promises David a lasting house. Mary hears the angel and gives her yes.",
      readings: "2 Samuel 7 · Psalm 89 · Romans 16 · Luke 1"
    },
    {
      id: "2026-12-25-womens",
      group: "womens",
      date: "2026-12-25",
      path: "womens/2026-12-25/index.html",
      title: "Christmas",
      sunday: "The Nativity of the Lord",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      traditionalName: "Christmas",
      badge: "Holy Day of Obligation",
      summary: "Mass during the Day. A messenger announces peace, the psalm says the whole earth has seen God's saving power, and John says the Word became flesh.",
      readings: "Isaiah 52 · Psalm 98 · Hebrews 1 · John 1"
    },
    {
      id: "2026-12-27-womens",
      group: "womens",
      date: "2026-12-27",
      path: "womens/2026-12-27/index.html",
      title: "The Holy Family",
      sunday: "The Holy Family of Jesus, Mary and Joseph",
      lectionaryYear: "B",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "The feast holds up the household of Jesus, Mary, and Joseph, and calls a Christian home a domestic church.",
      readings: "Sirach 3 · Psalm 128 · Colossians 3 · Luke 2"
    },
    {
      id: "2027-01-01-womens",
      group: "womens",
      date: "2027-01-01",
      path: "womens/2027-01-01/index.html",
      title: "Mary, Mother of God",
      sunday: "Mary, the Holy Mother of God",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      badge: "Holy Day of Obligation",
      summary: "On the octave of Christmas, the priestly blessing asks for peace, Paul says the Son was born of a woman, and Mary ponders the name of Jesus.",
      readings: "Numbers 6 · Psalm 67 · Galatians 4 · Luke 2"
    },
    {
      id: "2027-01-03-womens",
      group: "womens",
      date: "2027-01-03",
      path: "womens/2027-01-03/index.html",
      title: "The Epiphany",
      sunday: "The Epiphany of the Lord",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "Nations come to the light. The magi find the child with Mary his mother and offer their gifts.",
      readings: "Isaiah 60 · Psalm 72 · Ephesians 3 · Matthew 2"
    },
    {
      id: "2027-01-10-womens",
      group: "womens",
      date: "2027-01-10",
      path: "womens/2027-01-10/index.html",
      title: "The Baptism of the Lord",
      sunday: "The Baptism of the Lord",
      lectionaryYear: "B",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "Jesus is baptized in the Jordan. The Spirit descends, and the Father calls him the beloved Son.",
      readings: "Isaiah 42 · Psalm 29 · Acts 10 · Mark 1"
    },
    {
      id: "2026-12-27-young-adults",
      group: "young-adults",
      date: "2026-12-27",
      path: "young-adults/2026-12-27/index.html",
      title: "The Holy Family",
      sunday: "The Holy Family of Jesus, Mary and Joseph",
      lectionaryYear: "B",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "The feast holds up the household of Jesus, Mary, and Joseph.",
      readings: "Sirach 3 · Psalm 128 · Colossians 3 · Luke 2"
    },
    {
      id: "2027-01-01-young-adults",
      group: "young-adults",
      date: "2027-01-01",
      path: "young-adults/2027-01-01/index.html",
      title: "Mary, Mother of God",
      sunday: "Mary, the Holy Mother of God",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      badge: "Holy Day of Obligation",
      summary: "On the octave of Christmas, Mary ponders the name of Jesus.",
      readings: "Numbers 6 · Psalm 67 · Galatians 4 · Luke 2"
    },
    {
      id: "2027-01-03-young-adults",
      group: "young-adults",
      date: "2027-01-03",
      path: "young-adults/2027-01-03/index.html",
      title: "The Epiphany",
      sunday: "The Epiphany of the Lord",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "The magi find the child with Mary his mother and offer their gifts.",
      readings: "Isaiah 60 · Psalm 72 · Ephesians 3 · Matthew 2"
    },
    {
      id: "2026-12-27-couples",
      group: "couples",
      date: "2026-12-27",
      path: "couples/2026-12-27/index.html",
      title: "The Holy Family",
      sunday: "The Holy Family of Jesus, Mary and Joseph",
      lectionaryYear: "B",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "The feast holds up the household of Jesus, Mary, and Joseph.",
      readings: "Sirach 3 · Psalm 128 · Colossians 3 · Luke 2"
    },
    {
      id: "2027-01-01-couples",
      group: "couples",
      date: "2027-01-01",
      path: "couples/2027-01-01/index.html",
      title: "Mary, Mother of God",
      sunday: "Mary, the Holy Mother of God",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      badge: "Holy Day of Obligation",
      summary: "On the octave of Christmas, Mary ponders the name of Jesus.",
      readings: "Numbers 6 · Psalm 67 · Galatians 4 · Luke 2"
    },
    {
      id: "2027-01-03-couples",
      group: "couples",
      date: "2027-01-03",
      path: "couples/2027-01-03/index.html",
      title: "The Epiphany",
      sunday: "The Epiphany of the Lord",
      season: "christmas",
      seasonLabel: "Christmas",
      accent: "gold",
      summary: "The magi find the child with Mary his mother and offer their gifts.",
      readings: "Isaiah 60 · Psalm 72 · Ephesians 3 · Matthew 2"
    }
  ]
};
