import { createFileRoute } from "@tanstack/react-router";

const BASE_URL = "";

const entries = [
  { path: "/", priority: "1.0", changefreq: "weekly" as const },
  { path: "/hotels", priority: "0.9", changefreq: "weekly" as const },
  { path: "/hotels/retreat", priority: "0.9", changefreq: "weekly" as const },
  { path: "/hotels/boutique", priority: "0.9", changefreq: "weekly" as const },
  { path: "/cafes", priority: "0.8", changefreq: "monthly" as const },
  { path: "/experiences", priority: "0.8", changefreq: "monthly" as const },
  { path: "/wellness", priority: "0.8", changefreq: "monthly" as const },
  { path: "/stories", priority: "0.7", changefreq: "weekly" as const },
  { path: "/journey", priority: "0.7", changefreq: "monthly" as const },
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = entries.map((e) =>
          [
            "  <url>",
            `    <loc>${BASE_URL}${e.path}</loc>`,
            `    <changefreq>${e.changefreq}</changefreq>`,
            `    <priority>${e.priority}</priority>`,
            "  </url>",
          ].join("\n"),
        );
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
