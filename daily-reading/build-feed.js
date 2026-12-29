// Builds daily-reading/feed.xml: the read-aloud Bible readings for today and the past week.
// The player on greenhills.church/daily-bible-reading/ shows the newest one.
// GitHub runs this every night (see .github/workflows/publish.yml). The plan repeats
// every year, so nothing here needs changing on January 1.
//   node daily-reading/build-feed.js            build the feed
//   node daily-reading/build-feed.js --today    print today's date in Nashville
const fs = require("fs");
const path = require("path");
const here = f => path.join(__dirname, f);

const LINK = "https://greenhills.church/daily-bible-reading/";
const FEED = "https://scouthutt.github.io/sermons/daily-reading/feed.xml";
const AUTHOR = "Church of Christ in Green Hills";
const DAYS = 8;
const DAY = 86400000;

// Midnight in Nashville is 5 or 6 hours behind UTC, so ask for the local date by name.
const today = process.env.READING_DATE ||
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
if (process.argv.includes("--today")) { console.log(today); process.exit(); }

const { audio, readings } = JSON.parse(fs.readFileSync(here("readings.json"), "utf8"));
const x = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const items = [];
for (let i = 0; i < DAYS; i++) {
  const d = new Date(Date.parse(today + "T00:00:00Z") - i * DAY);
  const iso = d.toISOString().slice(0, 10);
  // 25 readings a month; the last one repeats until the 1st.
  const key = iso.slice(5, 7) + "-" + String(Math.min(d.getUTCDate(), 25)).padStart(2, "0");
  const r = readings[key];
  if (!r || !r.file || !(r.bytes > 0) || !(r.seconds > 0)) throw new Error("Reading missing from readings.json: " + key);
  const day = d.toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric" });
  items.push(`    <item>
      <title>${x(day + ": " + r.passages)}</title>
      <description>${x("Today's readings, read aloud from the World English Bible: " + r.passages + " · The Lord's Prayer.")}</description>
      <enclosure url="${x(audio + r.file)}" length="${r.bytes}" type="audio/mpeg"/>
      <guid isPermaLink="false">daily-reading-${iso}</guid>
      <link>${x(LINK)}</link>
      <pubDate>${new Date(d.getTime() + 6 * 3600000).toUTCString()}</pubDate>
      <itunes:duration>${Math.round(r.seconds)}</itunes:duration>
      <itunes:explicit>false</itunes:explicit>
    </item>`);
}

fs.writeFileSync(here("feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Daily Bible Reading</title>
    <link>${LINK}</link>
    <atom:link href="${FEED}" rel="self" type="application/rss+xml"/>
    <language>en-us</language>
    <description>Each day's four Bible readings, read aloud. World English Bible, public domain recording from AudioTreasure.com and PublicDomainAudioBibles.com.</description>
    <itunes:author>${x(AUTHOR)}</itunes:author>
    <itunes:explicit>false</itunes:explicit>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items.join("\n")}
  </channel>
</rss>
`);
console.log(`daily-reading/feed.xml written through ${today}`);
