import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map(({ href }) => href), "/flyer"].map((path) => ({ url: `${site.url}${path}` }));
}
