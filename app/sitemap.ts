import type { MetadataRoute } from "next";

const routes = [
  "/",
  "/kod-qr",
  "/generator-kodow-qr",
  "/darmowy-generator-kodow-qr",
  "/poradnik",
  "/waitlist",
  "/dla-kogo",
  "/funkcje",
  "/dynamiczny-kod-qr",
  "/statyczny-vs-dynamiczny-kod-qr",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const now = new Date();

  return routes.map((route) => ({
    url: new URL(route, base).toString(),
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
