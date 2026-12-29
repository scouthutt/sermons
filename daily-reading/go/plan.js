// Which reading belongs to which date, for the 52 Week Bible Reading Plan.
// Week 1 starts on the first Sunday of January, and each week runs Sunday to Saturday.
// In a year with 53 Sundays, the last week repeats week 52. Nothing here needs changing on January 1.
// Used by go/index.html in the browser and by build-feed.js in the nightly run.
(function (root) {
  var DAY = 86400000;
  var days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  function firstSunday(year) {
    var d = Date.UTC(year, 0, 1);
    return d + ((7 - new Date(d).getUTCDay()) % 7) * DAY;
  }
  // iso: "2027-01-03" gives "week-1-sunday"
  function reading(iso) {
    var t = Date.parse(iso + "T00:00:00Z"), year = Number(iso.slice(0, 4));
    var start = firstSunday(year);
    if (t < start) start = firstSunday(year - 1);
    var n = Math.round((t - start) / DAY);
    return "week-" + Math.min(Math.floor(n / 7) + 1, 52) + "-" + days[n % 7];
  }
  // step 1 is the next reading in the plan, -1 the one before
  function move(slug, step) {
    var p = slug.split("-"), n = (Number(p[1]) - 1) * 7 + days.indexOf(p[2]) + step;
    n = (n + 364) % 364;
    return "week-" + (Math.floor(n / 7) + 1) + "-" + days[n % 7];
  }
  function today() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  }
  var plan = { reading: reading, move: move, today: today };
  if (typeof module !== "undefined") module.exports = plan; else root.plan = plan;
})(this);
