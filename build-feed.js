// Builds feed.xml (the podcast RSS feed) from sermons.js and podcast.json.
// Runs automatically on GitHub every time a file changes. No need to run it by hand.
const fs = require("fs");

const cfg = JSON.parse(fs.readFileSync("podcast.json", "utf8"));
const src = fs.readFileSync("sermons.js", "utf8");
const data = src.slice(src.indexOf("`") + 1, src.lastIndexOf("`"));
const sermons = data.split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("#")).map(line => {
  const [date = "", title = "", speaker = "", scripture = "", series = "", topics = "", questions = "", audio = "", video = ""] =
    line.split("|").map(s => s.trim());
  return { date, title, speaker, scripture, series, topics, questions, audio, video };
}).filter(s => s.audio).sort((a, b) => b.date.localeCompare(a.date));

const x = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const hms = sec => { sec = Math.round(sec); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); };

async function fileInfo(url) {
  // Size and length come from Internet Archive's metadata for the item.
  const m = url.match(/archive\.org\/download\/([^/]+)\/(.+)$/);
  let size = 0, seconds = 0;
  if (m) {
    try {
      const meta = await (await fetch(`https://archive.org/metadata/${m[1]}`)).json();
      const f = (meta.files || []).find(f => f.name === decodeURIComponent(m[2]));
      if (f) { size = +f.size || 0; seconds = parseFloat(f.length) || 0; }
    } catch (e) { console.warn("metadata failed for", url, e.message); }
  }
  if (!size) {
    try { const r = await fetch(url, { method: "HEAD", redirect: "follow" }); size = +r.headers.get("content-length") || 0; }
    catch (e) { console.warn("HEAD failed for", url, e.message); }
  }
  return { size, seconds };
}

(async () => {
  const items = [];
  for (const s of sermons) {
    const { size, seconds } = await fileInfo(s.audio);
    if (process.env.REQUIRE_SIZES && (!size || !seconds)) throw new Error("No file details from Internet Archive for " + s.audio);
    const [y, mo, d] = s.date.split("-").map(Number);
    const pub = new Date(Date.UTC(y, mo - 1, d, 16, 0, 0)).toUTCString(); // Sunday ~10 AM Central
    const qs = (s.questions.match(/[^?]+\?/g) || []).map(q => q.trim());
    const plain = [`${s.speaker}${s.scripture ? " · " + s.scripture : ""}${s.series ? " · " + s.series + " series" : ""}`,
      qs.length ? "Questions this sermon answers: " + qs.join(" ") : "",
      s.video ? "Watch: " + s.video : ""].filter(Boolean).join("\n\n");
    const html = `<p>${x(s.speaker)}${s.scripture ? " · " + x(s.scripture) : ""}${s.series ? " · " + x(s.series) + " series" : ""}</p>` +
      (qs.length ? `<p>Questions this sermon answers:</p><ul>${qs.map(q => `<li>${x(q)}</li>`).join("")}</ul>` : "") +
      (s.video ? `<p><a href="${x(s.video)}">Watch on YouTube</a></p>` : "");
    items.push(`    <item>
      <title>${x(s.title)} (${x(s.speaker)})</title>
      <itunes:title>${x(s.title)}</itunes:title>
      <itunes:author>${x(s.speaker)}</itunes:author>
      <description>${x(plain)}</description>
      <content:encoded><![CDATA[${html}]]></content:encoded>
      <itunes:summary>${x(plain)}</itunes:summary>
      <enclosure url="${x(s.audio)}" length="${size}" type="audio/mpeg"/>
      <guid isPermaLink="false">${x(s.audio)}</guid>
      <link>${x(cfg.link + "#s-" + s.date)}</link>
      <pubDate>${pub}</pubDate>
      ${seconds ? `<itunes:duration>${hms(seconds)}</itunes:duration>` : ""}
      <itunes:episodeType>full</itunes:episodeType>
      <itunes:explicit>false</itunes:explicit>
    </item>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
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
      <itunes:name>${x(cfg.author)}</itunes:name>${cfg.email ? `
      <itunes:email>${x(cfg.email)}</itunes:email>` : ""}
    </itunes:owner>
    <itunes:image href="${x(cfg.image)}"/>
    <image><url>${x(cfg.image)}</url><title>${x(cfg.title)}</title><link>${x(cfg.link)}</link></image>
    <itunes:category text="${x(cfg.category)}">${cfg.subcategory ? `<itunes:category text="${x(cfg.subcategory)}"/>` : ""}</itunes:category>
    <itunes:explicit>false</itunes:explicit>
    <itunes:type>episodic</itunes:type>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items.join("\n")}
  </channel>
</rss>
`;
  fs.writeFileSync("feed.xml", xml);
  console.log(`feed.xml written with ${items.length} episodes`);
})();
