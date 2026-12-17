import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import { baseUrl } from "@/lib/seo";

/** Confirmed facts only. Add the address, founding year and hours once they are known. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.name,
  url: baseUrl,
  image: `${baseUrl}/social/home.jpg`,
  email: site.contact.email,
  telephone: site.contact.phone,
  areaServed: site.city,
  hasMap: site.contact.mapsUrl,
  founder: { "@type": "Person", name: site.proprietor.name },
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: `${baseUrl}${path}`,
  })),
});

export const projectJsonLd = (project: Project) => ({
  "@context": "https://schema.org",
  "@type": "Residence",
  name: project.name.en,
  description: project.intro.en,
  address: project.location.en,
  image: `${baseUrl}${project.cover.src}`,
});
