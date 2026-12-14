import type { MetadataRoute } from "next";
import { nav } from "@/content/site";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map(({ href }) => href)].map((path) => ({ url: `${siteUrl()}${path}` }));
}
