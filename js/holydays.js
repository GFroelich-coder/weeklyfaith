/* Holy days and feasts for the home page and group landing pages.
 *
 * Dates were checked for the 2026–2027 liturgical year:
 * Holy Family is the Sunday in the Christmas octave, December 27, 2026.
 * Epiphany (US) is the Sunday from January 2 to 8, so January 3, 2027.
 * The Baptism of the Lord is the next Sunday, January 10, 2027.
 * The Presentation of the Lord is Tuesday, February 2, 2027.
 * Easter Sunday 2027 is March 28, so Ash Wednesday is Wednesday, February 10, 2027.
 * Ash Wednesday is not a Holy Day of Obligation.
 *
 * site.js shows entries from today through windowDays (45). Add a future
 * date here; do not edit the pages.
 */
window.WEEKLY_FAITH_HOLY_DAYS = {
  windowDays: 45,
  days: [
    {
      date: "2026-12-08",
      title: "The Immaculate Conception of the Blessed Virgin Mary",
      note: "Solemnity, patronal feast of the United States",
      obligation: true
    },
    {
      date: "2026-12-12",
      title: "Our Lady of Guadalupe",
      note: "Feast. Mary appears to St. Juan Diego in 1531",
      obligation: false
    },
    {
      date: "2026-12-13",
      title: "Third Sunday of Advent (Gaudete Sunday)",
      note: "Gaudete Sunday",
      obligation: false
    },
    {
      date: "2026-12-20",
      title: "Fourth Sunday of Advent",
      note: "Last Sunday before Christmas",
      obligation: false
    },
    {
      date: "2026-12-25",
      title: "The Nativity of the Lord (Christmas)",
      note: "Solemnity",
      obligation: true
    },
    {
      date: "2026-12-26",
      title: "Saint Stephen, the First Martyr",
      note: "Feast",
      obligation: false
    },
    {
      date: "2026-12-27",
      title: "The Holy Family of Jesus, Mary and Joseph",
      note: "Feast. A model for our own families",
      obligation: false
    },
    {
      date: "2026-12-28",
      title: "The Holy Innocents, Martyrs",
      note: "Feast",
      obligation: false
    },
    {
      date: "2027-01-01",
      title: "Mary, the Holy Mother of God",
      note: "Solemnity, octave day of Christmas",
      obligation: true,
      extra: "Under the USCCB norm, the obligation is lifted only when January 1 falls on a Saturday or Monday. In 2027 it falls on a Friday, so it remains a Holy Day of Obligation."
    },
    {
      date: "2027-01-03",
      title: "The Epiphany of the Lord",
      note: "Solemnity. In the US, Epiphany is the Sunday between January 2 and 8",
      obligation: false
    },
    {
      date: "2027-01-10",
      title: "The Baptism of the Lord",
      note: "Feast. Closes the Christmas season",
      obligation: false
    },
    {
      date: "2027-01-22",
      title: "Day of Prayer for the Legal Protection of Unborn Children",
      note: "Observed in the dioceses of the United States",
      obligation: false
    },
    {
      date: "2027-01-25",
      title: "The Conversion of Saint Paul the Apostle",
      note: "Feast",
      obligation: false
    },
    {
      date: "2027-02-02",
      title: "The Presentation of the Lord",
      note: "Feast",
      obligation: false
    },
    {
      date: "2027-02-10",
      title: "Ash Wednesday",
      note: "Lent begins. Not a Holy Day of Obligation",
      obligation: false
    }
  ]
};
