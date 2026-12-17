"use client";

import { useState } from "react";
import Link from "next/link";
import T from "@/components/language/T";
import Photo from "@/components/ui/Photo";
import SampleTag from "@/components/ui/SampleTag";
import { projects, statusLabel, type ProjectStatus } from "@/data/projects";
import { bi } from "@/lib/i18n";

type Filter = ProjectStatus | "All";
const filterLabel = { All: bi("All", "அனைத்தும்"), ...statusLabel };
const filters = (Object.keys(filterLabel) as Filter[]).filter(
  (filter) => filter === "All" || projects.some(({ status }) => status === filter),
);

export default function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeSlug, setActiveSlug] = useState("");

  const shown = projects.filter(({ status }) => filter === "All" || status === filter);
  const active = shown.find(({ slug }) => slug === activeSlug) ?? shown[0];

  return (
    <section className="gutter pb-[clamp(72px,9vw,144px)]">
      <div className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 md:mx-0 md:px-0">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
            className="min-h-11 whitespace-nowrap"
          >
            <span
              className={`border-b pb-1 transition-colors duration-300 ${
                filter === name ? "border-gold" : "border-transparent text-slate hover:text-navy"
              }`}
            >
              <T {...filterLabel[name]} />
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-12">
        <ul className="border-b border-line md:col-span-7">
          {shown.map((project) => (
            <li
              key={project.slug}
              className="group relative border-t border-line py-7"
              onMouseEnter={() => setActiveSlug(project.slug)}
              onFocus={() => setActiveSlug(project.slug)}
            >
              <Photo photo={project.cover} sizes="100vw" className="mb-5 aspect-4/3 md:hidden" />
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="h-xl transition-transform duration-500 md:group-hover:translate-x-3">
                  <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
                    <T {...project.name} />
                  </Link>
                </h2>
                {project.sample && <SampleTag />}
              </div>
              <p className="mt-2 text-slate">
                <T {...project.location} />, <T {...statusLabel[project.status]} /> {project.year}
              </p>
            </li>
          ))}
        </ul>

        <div className="hidden md:col-span-4 md:col-start-9 md:block">
          <div className="sticky top-28" aria-hidden="true">
            {active && (
              <Photo
                key={active.slug}
                photo={active.cover}
                sizes="32vw"
                className="aspect-4/5 animate-[fade-in_500ms_ease-out]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
