import type { Metadata } from "next";
import { site } from "@/data/site";

const host = site.domain ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const baseUrl = host ? `https://${host}` : "http://localhost:3000";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
}

export function buildMetadata({ title, description, path, image = "/social/home.jpg", noindex }: PageMeta): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
    ...(noindex && { robots: { index: false } }),
  };
}
