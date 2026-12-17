import T from "@/components/language/T";
import type { Bi } from "@/lib/i18n";

export default function PageIntro({ title, text }: { title: Bi; text: Bi }) {
  return (
    <section className="gutter page-top pb-14 md:pb-20">
      <h1 className="h-hero max-w-[15ch] ta:max-w-[22ch]">
        <T {...title} />
      </h1>
      <p className="mt-7 max-w-lg text-lg text-slate">
        <T {...text} />
      </p>
    </section>
  );
}
