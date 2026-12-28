// Builds sunday-welcome/feed.xml (the video podcast feed) from episodes.js and podcast.json.
// Runs automatically on GitHub every time a file changes. No need to run it by hand.
const fs = require("fs");
const path = require("path");
const here = f => path.join(__dirname, f);

const cfg = JSON.parse(fs.readFileSync(here("podcast.json"), "utf8"));
const src = fs.readFileSync(here("episodes.js"), "utf8");
const data = src.slice(src.indexOf("`") + 1, src.lastIndexOf("`"));
const episodes = data.split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("#")).map(line => {
  const [date = "", title = "", description = "", video = "", seconds = ""] = line.split("|").map(s => s.trim());
  // A missing video or length would publish a broken episode, so stop here instead.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !title || !/^[\w-]+\.mp4$/.test(video) || !(+seconds > 0))
    throw new Error("Incomplete line in episodes.js: " + line);
  const file = here("videos/" + video);
  if (!fs.existsSync(file)) throw new Error("Video not found: sunday-welcome/videos/" + video);
  return { date, title, description, video: cfg.link + "videos/" + video, bytes: fs.statSync(file).size, seconds: Math.round(+seconds) };
}).sort((a, b) => b.date.localeCompare(a.date));

const x = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const items = episodes.map(e => {
  const [y, mo, d] = e.date.split("-").map(Number);
  const pub = new Date(Date.UTC(y, mo - 1, d, 18, 0, 0)).toUTCString(); // Sunday, about noon Central
  return `    <item>
      <title>${x(e.title)}</title>
      <itunes:title>${x(e.title)}</itunes:title>
      <itunes:author>${x(cfg.author)}</itunes:author>
      <description>${x(e.description)}</description>
      <itunes:summary>${x(e.description)}</itunes:summary>
      <enclosure url="${x(e.video)}" length="${e.bytes}" type="video/mp4"/>
      <guid isPermaLink="false">sunday-welcome-${e.date}</guid>
      <link>${x(cfg.link + "#e-" + e.date)}</link>
      <pubDate>${pub}</pubDate>
      <itunes:duration>${e.seconds}</itunes:duration>
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:explicit>false</itunes:explicit>
    </item>`;
});

fs.writeFileSync(here("feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${x(cfg.title)}</title>
    <link>${x(cfg.link)}</link>
    <atom:link href="${x(cfg.link + "feed.xml")}" rel="self" type="application/rss+xml"/>
    <language>${x(cfg.language)}</language>
    <description>${x(cfg.description)}</description>
    <itunes:summary>${x(cfg.description)}</itunes:summary>
    <itunes:author>${x(cfg.author)}</itunes:author>
    <itunes:owner>
      <itunes:name>${x(cfg.author)}</itunes:name>
      <itunes:email>${x(cfg.email)}</itunes:email>
    </itunes:owner>
    <itunes:image href="${x(cfg.image)}"/>
    <image><url>${x(cfg.image)}</url><title>${x(cfg.title)}</title><link>${x(cfg.link)}</link></image>
    <itunes:category text="${x(cfg.category)}"><itunes:category text="${x(cfg.subcategory)}"/></itunes:category>
    <itunes:explicit>false</itunes:explicit>
    <itunes:type>episodic</itunes:type>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items.join("\n")}
  </channel>
</rss>
`);
console.log(`sunday-welcome/feed.xml written with ${items.length} episodes`);
