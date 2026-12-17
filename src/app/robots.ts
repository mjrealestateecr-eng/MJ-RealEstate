import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { baseUrl } from "@/lib/seo";

/** Until a domain is set the site is a preview, so search engines are kept out. */
export default function robots(): MetadataRoute.Robots {
  if (!site.domain) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${baseUrl}/sitemap.xml` };
}
