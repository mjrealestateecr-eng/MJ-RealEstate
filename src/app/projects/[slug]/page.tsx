import type { Metadata } from "next";
import { notFound } from "next/navigation";
import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import FloorPlans from "@/components/project/FloorPlans";
import Gallery from "@/components/project/Gallery";
import KeyNumbers from "@/components/project/KeyNumbers";
import NextProject from "@/components/project/NextProject";
import ProjectFilm from "@/components/project/ProjectFilm";
import ReraBlock from "@/components/project/ReraBlock";
import Appointment from "@/components/sections/Appointment";
import JsonLd from "@/components/ui/JsonLd";
import Photo from "@/components/ui/Photo";
import SampleTag from "@/components/ui/SampleTag";
import { getNextProject, getProject, projects, statusLabel } from "@/data/projects";
import { printContentWarnings } from "@/lib/contentWarnings";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/structuredData";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  printContentWarnings();
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.name.en}, ${project.location.en}`,
    description: project.intro.en,
    path: `/projects/${project.slug}`,
    image: project.cover.src,
    noindex: project.sample,
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Homes", path: "/projects" },
            { name: project.name.en, path: `/projects/${project.slug}` },
          ]),
          ...(project.sample ? [] : [projectJsonLd(project)]),
        ]}
      />

      <section className="relative flex min-h-svh flex-col justify-between bg-deep text-ivory">
        <Photo photo={project.cover} sizes="100vw" preload className="absolute! inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/90 via-deep/10 to-deep/50" />
        <div className="gutter relative flex justify-end pt-24 lg:pt-28">
          {project.rera && <ReraBlock rera={project.rera} />}
        </div>
        <div className="gutter relative pb-14 md:pb-16">
          {project.sample && <SampleTag />}
          <h1 className="h-hero mt-4 max-w-[14ch] ta:max-w-[22ch]">
            <T {...project.name} />
          </h1>
          <p className="mt-5 text-lg">
            <T {...project.location} />, <T {...statusLabel[project.status]} /> {project.year}
          </p>
        </div>
      </section>

      <KeyNumbers project={project} />

      <section className="gutter section">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-6">
            <p className="h-lg">
              <T {...project.intro} />
            </p>
            {project.sample && (
              <p className="mt-6 text-sm text-slate">
                <T
                  en="This is a sample page. It shows how a finished home will be presented."
                  ta="இது மாதிரிப் பக்கம். முடிந்த வீடு எப்படிக் காட்டப்படும் என்பதற்கான எடுத்துக்காட்டு."
                />
              </p>
            )}
          </Reveal>
          <Reveal className="grid gap-9 md:col-span-5 md:col-start-8">
            <div>
              <h2 className="h-md">
                <T en="The challenge" ta="சவால்" />
              </h2>
              <p className="mt-2 text-slate">
                <T {...project.story.challenge} />
              </p>
            </div>
            <div>
              <h2 className="h-md">
                <T en="What we did" ta="நாங்கள் செய்தது" />
              </h2>
              <p className="mt-2 text-slate">
                <T {...project.story.answer} />
              </p>
            </div>
            <div className="border-t border-line pt-6">
              <h2 className="h-md">
                <T en="Materials" ta="பொருட்கள்" />
              </h2>
              <ul className="mt-2 flex flex-wrap gap-x-6 text-slate">
                {project.materials.map((material) => (
                  <li key={material.en}>
                    <T {...material} />
                  </li>
                ))}
              </ul>
            </div>
            {project.architect && (
              <div>
                <h2 className="h-md">
                  <T en="Architect" ta="கட்டிடக் கலைஞர்" />
                </h2>
                <p className="mt-2 text-slate">{project.architect}</p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <Gallery images={project.gallery} />
      {project.floorPlans && <FloorPlans plans={project.floorPlans} />}
      {project.film && <ProjectFilm film={project.film} />}
      <Appointment project={project.name.en} />
      {next.slug !== project.slug && <NextProject project={next} />}
    </>
  );
}
