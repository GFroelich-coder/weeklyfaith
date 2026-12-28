/* Home page, group landing pages, and the shared /week/ hub. */
(function () {
  "use strict";

  var data = window.WEEKLY_FAITH;

  var CHURCH_KEY = "weeklyfaith.church";

  function selectedChurch() {
    var churches = data.churches || [];
    if (!churches.length) return null;
    var id = null;
    try {
      id = localStorage.getItem(CHURCH_KEY);
    } catch (err) {
      id = null;
    }
    if (!id) return null;
    for (var i = 0; i < churches.length; i++) {
      if (churches[i].id === id) return churches[i];
    }
    return null;
  }

  function isSafePath(path) {
    return typeof path === "string" && /^[a-z0-9._/-]+$/i.test(path) && path.indexOf("..") === -1;
  }

  function hrefFromRoot(path) {
    var root = document.body && document.body.getAttribute("data-root");
    if (!root) return path;
    return root.replace(/\/$/, "") + "/" + String(path).replace(/^\//, "");
  }

  function groupsToShow() {
    var church = selectedChurch();
    var groups = (data.groups || []).filter(function (group) {
      return group && group.hidden !== true && group.status !== "hidden";
    });
    if (!church || !church.groups) return groups;
    return groups.filter(function (group) {
      return church.groups.indexOf(group.id) !== -1;
    });
  }

  function weeksToShow() {
    var church = selectedChurch();
    return (data.weeks || []).filter(function (week) {
      if (!week || !week.date || !week.group || !week.title || !isSafePath(week.path)) return false;
      if (week.church && (!church || week.church !== church.id)) return false;
      if (church && church.groups && church.groups.indexOf(week.group) === -1) return false;
      return true;
    });
  }

  function groupById(id) {
    var groups = data.groups || [];
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].id === id) return groups[i];
    }
    return null;
  }

  function groupIndex(id) {
    var groups = data.groups || [];
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].id === id) return i;
    }
    return 999;
  }

  function comingSunday(now) {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var delta = (7 - d.getDay()) % 7;
    d.setDate(d.getDate() + delta);
    return d;
  }

  function parseISODate(iso) {
    var parts = String(iso).split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  /* Calendar date in America/Chicago. Monday 00:00 there starts the new week. */
  function chicagoTodayISO() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());
    var map = {};
    parts.forEach(function (part) { map[part.type] = part.value; });
    if (!map.year || !map.month || !map.day) return toISO(new Date());
    return map.year + "-" + map.month + "-" + map.day;
  }

  /* Sunday stays that Sunday. Monday through Saturday point at the coming Sunday. */
  function comingSundayISO(todayIso) {
    var date = parseISODate(todayIso);
    var delta = (7 - date.getDay()) % 7;
    date.setDate(date.getDate() + delta);
    return toISO(date);
  }

  function toISO(date) {
    var month = String(date.getMonth() + 1);
    var day = String(date.getDate());
    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function formatLong(iso) {
    var parts = String(iso).split("-");
    if (parts.length !== 3) return String(iso);
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(date.getTime())) return String(iso);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function isSundayISO(iso) {
    return parseISODate(iso).getDay() === 0;
  }

  function pageLabel(week, todayIso, sundayIso) {
    if (week.date === sundayIso) return "This Sunday";
    if (week.date === todayIso) return "Today";
    if (week.date > todayIso) return "Coming up";
    return "Latest page";
  }

  /* One card per group. Prefer a page for today, then the coming Sunday,
     then the next date still ahead, then the latest page already past.
     A feast on a weekday is not dropped just because another group has the Sunday. */
  function featuredWeeks(weeks, sundayIso, todayIso) {
    var byGroup = {};
    weeks.forEach(function (week) {
      if (!byGroup[week.group]) byGroup[week.group] = [];
      byGroup[week.group].push(week);
    });

    var picks = [];
    Object.keys(byGroup).forEach(function (groupId) {
      var list = byGroup[groupId].slice().sort(function (a, b) {
        if (a.date < b.date) return -1;
        if (a.date > b.date) return 1;
        return 0;
      });
      var todayPage = null;
      var sundayPage = null;
      var future = null;
      var past = null;
      list.forEach(function (week) {
        if (week.date === todayIso) todayPage = week;
        if (week.date === sundayIso) sundayPage = week;
        if (week.date > todayIso && !future) future = week;
        if (week.date < todayIso) past = week;
      });
      var chosen = todayPage || sundayPage || future || past;
      if (!chosen) return;
      picks.push({ week: chosen, label: pageLabel(chosen, todayIso, sundayIso) });
    });

    picks.sort(function (a, b) { return groupIndex(a.week.group) - groupIndex(b.week.group); });
    return picks;
  }

  function joinNames(names) {
    if (names.length <= 1) return names[0] || "";
    if (names.length === 2) return names[0] + " and " + names[1];
    return names.slice(0, -1).join(", ") + ", and " + names[names.length - 1];
  }

  function weekLinkList(weeks) {
    var list = document.createElement("ul");
    list.className = "archive-list";
    weeks.forEach(function (week) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = hrefFromRoot(week.path);
      var date = document.createElement("span");
      date.className = "archive-date";
      date.textContent = formatLong(week.date);
      var title = document.createElement("span");
      title.className = "archive-title";
      title.textContent = week.title;
      link.append(date, title);
      item.append(link);
      list.append(item);
    });
    return list;
  }

  function renderChurchPicker() {
    var mount = document.querySelector("[data-mount='church']");
    if (!mount) return;
    var churches = data.churches || [];
    if (!churches.length) {
      mount.hidden = true;
      mount.replaceChildren();
      return;
    }

    mount.hidden = false;
    var current = selectedChurch();
    var label = document.createElement("label");
    label.className = "church-picker";
    var caption = document.createElement("span");
    caption.textContent = "Your church";
    var select = document.createElement("select");
    select.setAttribute("aria-label", "Your church");
    var any = document.createElement("option");
    any.value = "";
    any.textContent = "All public pages";
    select.append(any);
    churches.forEach(function (church) {
      var option = document.createElement("option");
      option.value = church.id;
      option.textContent = church.name;
      if (current && current.id === church.id) option.selected = true;
      select.append(option);
    });
    select.addEventListener("change", function () {
      try {
        if (select.value) localStorage.setItem(CHURCH_KEY, select.value);
        else localStorage.removeItem(CHURCH_KEY);
      } catch (err) {
        /* Storage can be blocked. The picker still shows the current choice. */
      }
      renderHome();
    });
    label.append(caption, select);
    mount.replaceChildren(label);
  }

  function renderGroupWeeks() {
    var mount = document.querySelector("[data-mount='group-weeks']");
    if (!mount) return;
    var groupId = mount.getAttribute("data-group");
    var list = weeksToShow().filter(function (week) {
      return week.group === groupId;
    }).sort(function (a, b) {
      if (a.date < b.date) return 1;
      if (a.date > b.date) return -1;
      return 0;
    });

    mount.replaceChildren();
    if (!list.length) {
      var empty = document.createElement("p");
      empty.className = "quiet";
      empty.textContent = "No pages posted yet.";
      mount.append(empty);
      return;
    }

    var ul = document.createElement("ul");
    ul.className = "archive-list";
    list.forEach(function (week) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = hrefFromRoot(week.path);
      link.className = "accent-" + (week.accent || "violet");
      var date = document.createElement("span");
      date.className = "archive-date";
      date.textContent = formatLong(week.date);
      var title = document.createElement("span");
      title.className = "archive-title";
      title.textContent = week.title;
      link.append(date, title);
      if (week.sunday || week.lectionaryYear) {
        var line = document.createElement("span");
        line.className = "archive-line";
        line.textContent = [week.sunday, week.lectionaryYear ? "Year " + week.lectionaryYear : ""]
          .filter(Boolean)
          .join(" · ");
        link.append(line);
      }
      item.append(link);
      ul.append(item);
    });
    mount.append(ul);
  }

  function renderWeekLinks(mount, weeks, emptyText) {
    mount.replaceChildren();
    if (!weeks.length) {
      var note = document.createElement("p");
      note.className = "quiet";
      note.textContent = emptyText;
      mount.append(note);
      return;
    }
    mount.append(weekLinkList(weeks));
  }

  /* Coming Sunday stays the featured page. Upcoming keeps the next two Sundays
     and any feast that falls on a weekday before that second Sunday, including
     a holy day still ahead that sits between today and the featured Sunday. */
  function renderFeaturedWeek() {
    var mount = document.querySelector("[data-mount='featured-week']");
    if (!mount) return;
    var groupId = mount.getAttribute("data-group");
    var weeks = weeksToShow().filter(function (week) { return week.group === groupId; });
    weeks.sort(function (a, b) {
      if (a.date < b.date) return -1;
      if (a.date > b.date) return 1;
      return 0;
    });

    var todayIso = chicagoTodayISO();
    var currentIso = comingSundayISO(todayIso);
    var featured = null;
    var i;
    for (i = 0; i < weeks.length; i++) {
      if (weeks[i].date === todayIso) {
        featured = weeks[i];
        break;
      }
    }
    if (!featured) {
      for (i = 0; i < weeks.length; i++) {
        if (weeks[i].date === currentIso) {
          featured = weeks[i];
          break;
        }
      }
    }
    if (!featured) {
      for (i = 0; i < weeks.length; i++) {
        if (weeks[i].date >= todayIso) {
          featured = weeks[i];
          break;
        }
      }
    }
    if (!featured && weeks.length) featured = weeks[weeks.length - 1];

    var heading = document.getElementById("featured-heading");
    mount.replaceChildren();
    if (!featured) {
      if (heading) heading.textContent = "This week";
      var empty = document.createElement("p");
      empty.className = "quiet";
      empty.textContent = "No pages posted yet.";
      mount.append(empty);
      return;
    }

    var label = pageLabel(featured, todayIso, currentIso);
    if (heading) heading.textContent = label;

    var card = document.createElement("article");
    card.className = "feature accent-" + (featured.accent || "violet");
    var kicker = document.createElement("p");
    kicker.className = "kicker";
    kicker.textContent = label;
    var title = document.createElement("h3");
    title.textContent = featured.title;
    var dateLine = document.createElement("p");
    dateLine.className = "feature-date";
    dateLine.textContent = formatLong(featured.date);
    var line = document.createElement("p");
    line.className = "feature-line";
    line.textContent = [featured.sunday, featured.lectionaryYear ? "Year " + featured.lectionaryYear : ""]
      .filter(Boolean)
      .join(" · ");
    card.append(kicker, title, dateLine, line);
    if (featured.summary) {
      var summary = document.createElement("p");
      summary.className = "feature-summary";
      summary.textContent = featured.summary;
      card.append(summary);
    }
    if (featured.readings) {
      var readings = document.createElement("p");
      readings.className = "feature-readings";
      readings.textContent = featured.readings;
      card.append(readings);
    }
    if (featured.badge) {
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = featured.badge;
      card.append(badge);
    }
    var link = document.createElement("a");
    link.className = "btn";
    link.href = hrefFromRoot(featured.path);
    link.textContent = "Open this week's page";
    card.append(link);
    mount.append(card);

    var upcoming = [];
    var past = [];
    var sundayCount = 0;
    weeks.forEach(function (week) {
      if (week.id === featured.id) return;
      if (week.date < todayIso) {
        past.push(week);
        return;
      }
      if (sundayCount >= 2) return;
      upcoming.push(week);
      if (isSundayISO(week.date)) sundayCount++;
    });
    past.sort(function (a, b) { return a.date < b.date ? 1 : -1; });

    var upcomingMount = document.querySelector("[data-mount='upcoming-weeks']");
    if (upcomingMount) renderWeekLinks(upcomingMount, upcoming, "No later weeks are posted yet.");
    var pastMount = document.querySelector("[data-mount='past-weeks']");
    if (pastMount) renderWeekLinks(pastMount, past.slice(0, 3), "No earlier weeks yet.");
  }

  function renderHolyDays() {
    var mount = document.querySelector("[data-mount='holy-days']");
    if (!mount) return;
    var catalog = window.WEEKLY_FAITH_HOLY_DAYS;
    var days = catalog && catalog.days ? catalog.days : [];
    var windowDays = catalog && catalog.windowDays ? catalog.windowDays : 45;
    var now = new Date();
    var start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var end = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    end.setDate(end.getDate() + windowDays);
    var startIso = toISO(start);
    var endIso = toISO(end);
    var visible = days.filter(function (day) {
      return day && day.date >= startIso && day.date <= endIso && day.title;
    }).sort(function (a, b) {
      if (a.date < b.date) return -1;
      if (a.date > b.date) return 1;
      return 0;
    });

    mount.replaceChildren();
    var note = document.createElement("p");
    note.className = "section-note";
    note.textContent = "From today through the next " + windowDays + " days.";
    mount.append(note);

    if (!visible.length) {
      var empty = document.createElement("p");
      empty.className = "quiet";
      empty.textContent = "No feast or holy day in this stretch.";
      mount.append(empty);
      return;
    }

    var list = document.createElement("ol");
    list.className = "holy-days";
    visible.forEach(function (day) {
      var date = new Date(Number(day.date.slice(0, 4)), Number(day.date.slice(5, 7)) - 1, Number(day.date.slice(8, 10)));
      var item = document.createElement("li");
      if (day.date === startIso) {
        item.className = "is-current";
        item.setAttribute("aria-current", "date");
      }
      var when = document.createElement("p");
      when.className = "holy-date";
      when.textContent = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      var body = document.createElement("div");
      var title = document.createElement("p");
      title.className = "holy-title";
      title.textContent = day.title;
      var detail = document.createElement("p");
      detail.className = "holy-detail";
      var weekday = date.toLocaleDateString("en-US", { weekday: "long" });
      detail.textContent = day.note ? weekday + " · " + day.note : weekday;
      body.append(title, detail);
      if (day.obligation) {
        var badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "Holy Day of Obligation";
        body.append(badge);
      }
      item.append(when, body);
      list.append(item);
    });
    mount.append(list);

    visible.forEach(function (day) {
      if (!day.extra) return;
      var extra = document.createElement("p");
      extra.textContent = day.extra;
      mount.append(extra);
    });
  }

  /* Shared /week/ hub: coming Sunday at the top, today's feast too when it
     is listed, later dates under Upcoming, and earlier dates in Past weeks. */
  function renderWeekHub() {
    var root = document.querySelector("[data-week-hub]");
    if (!root) return;

    var nodes = root.querySelectorAll("li[data-date]");
    var items = [];
    var i;
    for (i = 0; i < nodes.length; i++) {
      var date = nodes[i].getAttribute("data-date");
      if (!date) continue;
      items.push({ date: date, node: nodes[i] });
    }
    if (!items.length) return;

    items.sort(function (a, b) {
      if (a.date < b.date) return -1;
      if (a.date > b.date) return 1;
      return 0;
    });

    var todayIso = chicagoTodayISO();
    var sundayIso = comingSundayISO(todayIso);
    var byDate = {};
    items.forEach(function (item) { byDate[item.date] = item; });

    var featured = [];
    if (byDate[todayIso]) featured.push(byDate[todayIso]);
    if (sundayIso !== todayIso && byDate[sundayIso]) featured.push(byDate[sundayIso]);
    if (!featured.length) {
      for (i = 0; i < items.length; i++) {
        if (items[i].date >= todayIso) {
          featured.push(items[i]);
          break;
        }
      }
    }
    if (!featured.length) featured.push(items[items.length - 1]);

    var featuredDates = {};
    featured.forEach(function (item) { featuredDates[item.date] = true; });

    var upcoming = items.filter(function (item) {
      return item.date >= todayIso && !featuredDates[item.date];
    });
    var past = items.filter(function (item) {
      return item.date < todayIso;
    }).sort(function (a, b) {
      if (a.date < b.date) return 1;
      if (a.date > b.date) return -1;
      return 0;
    });

    function fill(list, chosen) {
      if (!list) return;
      list.replaceChildren();
      chosen.forEach(function (item) { list.append(item.node); });
    }

    fill(root.querySelector("[data-mount='week-hub-featured']"), featured);
    fill(root.querySelector("[data-mount='week-hub-upcoming']"), upcoming);
    fill(root.querySelector("[data-mount='week-hub-past']"), past);

    var upcomingBlock = root.querySelector("[data-week-hub-upcoming]");
    if (upcomingBlock) upcomingBlock.hidden = !upcoming.length;
    var pastBlock = root.querySelector("[data-week-hub-past]");
    if (pastBlock) pastBlock.hidden = !past.length;

    var heading = root.querySelector("[data-week-hub-heading]");
    if (heading) {
      if (featured.length === 1 && featured[0].date === sundayIso) heading.textContent = "This Sunday";
      else if (featured.length === 1 && featured[0].date === todayIso) heading.textContent = "Today";
      else heading.textContent = "This week";
    }
  }

  function renderHome() {
    if (!data) return;
    var weekMount = document.querySelector("[data-mount='this-week']");
    var groupMount = document.querySelector("[data-mount='groups']");
    var archiveMount = document.querySelector("[data-mount='archive']");
    var groupWeeksMount = document.querySelector("[data-mount='group-weeks']");
    var holyMount = document.querySelector("[data-mount='holy-days']");
    var featuredMount = document.querySelector("[data-mount='featured-week']");
    if (!weekMount && !groupMount && !archiveMount && !groupWeeksMount && !holyMount && !featuredMount) return;

    renderChurchPicker();

    var weeks = weeksToShow();
    var groups = groupsToShow();
    var todayIso = chicagoTodayISO();
    var sundayIso = comingSundayISO(todayIso);
    var featured = featuredWeeks(weeks, sundayIso, todayIso);
    var highlighted = {};
    featured.forEach(function (item) { highlighted[item.week.id] = true; });

    var season = document.querySelector("[data-mount='season']");
    if (season && featured[0] && featured[0].week.seasonLabel) {
      season.textContent = featured[0].week.seasonLabel;
    }

    if (weekMount) {
      weekMount.replaceChildren();
      var byDate = [];
      var dateIndex = {};
      featured.forEach(function (item) {
        var key = item.week.date;
        if (!dateIndex[key]) {
          dateIndex[key] = { label: item.label, weeks: [] };
          byDate.push(dateIndex[key]);
        }
        dateIndex[key].weeks.push(item.week);
      });

      /* A date card lists every live group that has a page for that date,
         even when another group's featured page is a different day. */
      byDate.forEach(function (bucket) {
        var date = bucket.weeks[0] && bucket.weeks[0].date;
        var seen = {};
        bucket.weeks.forEach(function (week) { seen[week.group] = true; });
        weeks.forEach(function (week) {
          if (!date || week.date !== date || seen[week.group]) return;
          var group = groupById(week.group);
          if (!group || group.status !== "live" || !isSafePath(week.path)) return;
          bucket.weeks.push(week);
          seen[week.group] = true;
        });
      });

      if (!byDate.length) {
        var empty = document.createElement("p");
        empty.className = "quiet";
        empty.textContent = "The next Sunday page has not been posted yet.";
        weekMount.append(empty);
      } else {
        byDate.forEach(function (bucket) {
          bucket.weeks.sort(function (a, b) {
            return groupIndex(a.group) - groupIndex(b.group);
          });
          var week = bucket.weeks[0];
          var card = document.createElement("article");
          card.className = "feature accent-" + (week.accent || "violet");

          var kicker = document.createElement("p");
          kicker.className = "kicker";
          kicker.textContent = bucket.label;

          var heading = document.createElement("h3");
          heading.textContent = week.title;

          var date = document.createElement("p");
          date.className = "feature-date";
          date.textContent = formatLong(week.date);

          var line = document.createElement("p");
          line.className = "feature-line";
          line.textContent = [week.sunday, week.lectionaryYear ? "Year " + week.lectionaryYear : ""]
            .filter(Boolean)
            .join(" · ");

          card.append(kicker, heading, date, line);

          if (week.summary) {
            var summary = document.createElement("p");
            summary.className = "feature-summary";
            summary.textContent = week.summary;
            card.append(summary);
          }
          if (week.readings) {
            var readings = document.createElement("p");
            readings.className = "feature-readings";
            readings.textContent = week.readings;
            card.append(readings);
          }
          if (week.badge) {
            var badge = document.createElement("span");
            badge.className = "badge";
            badge.textContent = week.badge;
            card.append(badge);
          }

          var actions = document.createElement("div");
          actions.className = "feature-groups";
          bucket.weeks.forEach(function (entry) {
            var group = groupById(entry.group);
            if (!group || group.status !== "live" || !isSafePath(entry.path)) return;
            var link = document.createElement("a");
            link.className = "btn";
            link.setAttribute("data-group", group.id);
            link.href = hrefFromRoot(entry.path);
            link.textContent = group.name;
            actions.append(link);
          });
          if (actions.childElementCount) card.append(actions);

          weekMount.append(card);
        });
      }
    }

    if (groupMount) {
      groupMount.replaceChildren();
      groups.forEach(function (group) {
        var feature = null;
        for (var i = 0; i < featured.length; i++) {
          if (featured[i].week.group === group.id) {
            feature = featured[i];
            break;
          }
        }
        var live = group.status === "live" && feature;
        var card = document.createElement(live ? "a" : "article");
        card.className = "group-card" + (live ? "" : " is-soon");
        if (live) card.href = hrefFromRoot(feature.week.path);

        var heading = document.createElement("h3");
        heading.textContent = group.name;
        var status = document.createElement("p");
        status.className = "group-status";
        if (live) status.textContent = feature.label;
        else if (group.status === "live") status.textContent = "No page yet";
        else status.textContent = "Coming soon";
        var desc = document.createElement("p");
        desc.className = "group-desc";
        desc.textContent = group.description || "";
        card.append(heading, status, desc);
        groupMount.append(card);
      });
    }

    if (archiveMount) {
      archiveMount.replaceChildren();
      var soonNames = [];
      groups.forEach(function (group) {
        var mine = weeks.filter(function (week) { return week.group === group.id; });
        var past = mine
          .filter(function (week) { return week.date < sundayIso && !highlighted[week.id]; })
          .sort(function (a, b) { return a.date < b.date ? 1 : -1; });
        var scheduled = mine
          .filter(function (week) { return week.date > sundayIso && !highlighted[week.id]; })
          .sort(function (a, b) { return a.date > b.date ? 1 : -1; });

        if (!past.length && !scheduled.length && group.status !== "live") {
          soonNames.push(group.name);
          return;
        }

        var block = document.createElement("div");
        block.className = "archive-group";
        var heading = document.createElement("h3");
        heading.textContent = group.name;
        block.append(heading);

        if (past.length) {
          block.append(weekLinkList(past));
        } else {
          var note = document.createElement("p");
          note.className = "quiet";
          note.textContent = "No earlier weeks yet.";
          block.append(note);
        }

        if (scheduled.length) {
          var label = document.createElement("p");
          label.className = "archive-label";
          label.textContent = "Scheduled";
          block.append(label, weekLinkList(scheduled));
        }

        archiveMount.append(block);
      });

      if (soonNames.length) {
        var pending = document.createElement("p");
        pending.className = "quiet";
        pending.textContent = joinNames(soonNames) + (soonNames.length === 1 ? " is coming soon." : " are coming soon.");
        archiveMount.append(pending);
      }
    }

    renderGroupWeeks();
    renderFeaturedWeek();
    renderHolyDays();
  }

  renderHome();
  renderWeekHub();
})();
