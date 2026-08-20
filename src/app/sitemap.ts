import type { MetadataRoute } from "next";
import { FAQ } from "@/lib/faq";
import { NAV, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();
  const paths = ["/", ...NAV.map((item) => item.href), ...FAQ.map((item) => `/faq/${item.slug}`)];

  return paths.map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    lastModified: now,
  }));
}
