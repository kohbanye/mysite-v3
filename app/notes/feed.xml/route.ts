import { siteConfig } from "@/config/site";
import { getAllNotes, notePath } from "@/lib/notes";

export const dynamic = "force-static";

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

export const GET = () => {
  const notesUrl = new URL("/notes", siteConfig.url).href;
  const feedUrl = new URL("/notes/feed.xml", siteConfig.url).href;
  const items = getAllNotes()
    .map((note) => {
      const url = escapeXml(new URL(notePath(note.slug), siteConfig.url).href);
      const categories = note.tags
        .map((tag) => `<category>${escapeXml(tag)}</category>`)
        .join("");

      return `<item>
      <title>${escapeXml(note.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(note.description)}</description>
      <pubDate>${new Date(note.date).toUTCString()}</pubDate>
      ${categories}
    </item>`;
    })
    .join("\n    ");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${siteConfig.name} — Notes`)}</title>
    <link>${escapeXml(notesUrl)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
};
