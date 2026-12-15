import type { APIContext } from "astro";
import { getPosts } from "../utils/blog";

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function GET({ site }: APIContext) {
  const posts = await getPosts();

  const items = posts.map(({ id, data }) => {
    const url = new URL(`/blog/${id}/`, site).href;
    return `
    <item>
      <title>${escape(data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escape(data.description)}</description>
      <dc:creator>${escape(
        data.guest?.name ?? "Nicolás Santángelo",
      )}</dc:creator>
      <pubDate>${data.date.toUTCString()}</pubDate>
    </item>`;
  });

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>nicosantangelo</title>
    <link>${new URL("/blog/", site).href}</link>
    <atom:link href="${
      new URL("/rss.xml", site).href
    }" rel="self" type="application/rss+xml" />
    <description>Some words that I've written</description>
    <language>en</language>${items.join("")}
  </channel>
</rss>
`;

  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
