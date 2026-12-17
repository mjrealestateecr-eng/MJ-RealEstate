import ProjectIndex from "@/components/project/ProjectIndex";
import Appointment from "@/components/sections/Appointment";
import JsonLd from "@/components/ui/JsonLd";
import PageIntro from "@/components/ui/PageIntro";
import { bi } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structuredData";

export const metadata = buildMetadata({
  title: "Homes by MJ Builders",
  description:
    "Homes in Chennai by MJ Builders, the building arm of MJ Realty. See the size, the materials and the story of each one.",
  path: "/projects",
  image: "/social/homes.jpg",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Homes", path: "/projects" },
        ])}
      />
      <PageIntro
        title={bi("Homes by MJ Builders", "MJ Builders கட்டும் வீடுகள்")}
        text={bi(
          "MJ Builders is our building arm. Each home starts with the land it stands on.",
          "MJ Builders எங்கள் கட்டுமானப் பிரிவு. ஒவ்வொரு வீடும் அது நிற்கும் நிலத்திலிருந்தே தொடங்குகிறது.",
        )}
      />
      <ProjectIndex />
      <Appointment />
    </>
  );
}
