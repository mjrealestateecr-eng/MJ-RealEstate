import Link from "next/link";
import T from "@/components/language/T";
import Photo from "@/components/ui/Photo";
import type { Project } from "@/data/projects";

export default function NextProject({ project }: { project: Project }) {
  return (
    <section className="group relative text-ivory">
      <Photo
        photo={project.cover}
        sizes="100vw"
        className="aspect-4/5 sm:aspect-16/9 lg:aspect-21/9"
        imageClassName="transition-transform duration-1000 group-hover:scale-[1.03]"
        caption={false}
      />
      <div className="absolute inset-0 bg-linear-to-t from-deep/90 to-deep/20" />
      <div className="gutter absolute inset-x-0 bottom-0 pb-12 md:pb-16">
        <p>
          <T en="Next home" ta="அடுத்த வீடு" />
        </p>
        <h2 className="h-xl mt-2">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            <T {...project.name} />
          </Link>
        </h2>
      </div>
    </section>
  );
}
