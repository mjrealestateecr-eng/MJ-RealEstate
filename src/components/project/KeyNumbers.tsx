import T from "@/components/language/T";
import type { Project } from "@/data/projects";
import { bi } from "@/lib/i18n";

export default function KeyNumbers({ project }: { project: Project }) {
  const numbers = [
    { label: bi("sq. ft. built", "சதுர அடி"), value: project.area.toLocaleString("en-IN") },
    { label: project.floors === 1 ? bi("floor", "தளம்") : bi("floors", "தளங்கள்"), value: project.floors },
    { label: project.homes === 1 ? bi("home", "வீடு") : bi("homes", "வீடுகள்"), value: project.homes },
    {
      label: project.status === "Completed" ? bi("finished", "முடிந்த ஆண்டு") : bi("expected", "எதிர்பார்க்கும் ஆண்டு"),
      value: project.year,
    },
  ];

  return (
    <dl className="gutter grid grid-cols-2 gap-y-8 border-b border-line py-10 md:grid-cols-[2fr_1fr_1fr_1fr] md:py-14">
      {numbers.map(({ label, value }) => (
        <div key={label.en} className="flex flex-col-reverse justify-end">
          <dt className="text-slate">
            <T {...label} />
          </dt>
          <dd className="h-xl tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
