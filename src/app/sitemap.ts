import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { baseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/land", "/projects", "/approach", "/about", "/contact", "/privacy"];
  const homes = projects.filter(({ sample }) => !sample).map(({ slug }) => `/projects/${slug}`);
  return [...pages, ...homes].map((path) => ({ url: `${baseUrl}${path}` }));
}
