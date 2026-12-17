import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";
import type { Bi } from "@/lib/i18n";

interface StepsProps {
  title: Bi;
  steps: { name: Bi; text: Bi }[];
  className?: string;
}

/** Steps on a staircase that climbs from left to right. On phones it becomes a plain list. */
export default function Steps({ title, steps, className = "" }: StepsProps) {
  return (
    <section className={`gutter section ${className}`}>
      <h2 className="h-xl max-w-[18ch] ta:max-w-[30ch]">
        <T {...title} />
      </h2>
      <ol className="mt-12 grid md:mt-6 md:auto-cols-fr md:grid-flow-col">
        {steps.map(({ name, text }, index) => (
          <li
            key={name.en}
            style={{ "--drop": `${(steps.length - 1 - index) * 4}rem` } as React.CSSProperties}
            className={`relative border-t border-gold py-6 md:mt-(--drop) md:pt-6 md:pr-8 md:pb-0 ${
              index > 0 ? "md:pl-8 md:before:absolute md:before:top-0 md:before:left-0 md:before:h-16 md:before:w-px md:before:bg-gold" : ""
            }`}
          >
            <Reveal delay={index * 0.1}>
              <span className="font-display text-5xl leading-none tabular-nums md:text-6xl">{index + 1}</span>
              <h3 className="h-md mt-4">
                <T {...name} />
              </h3>
              <p className="mt-2 max-w-sm text-slate">
                <T {...text} />
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
