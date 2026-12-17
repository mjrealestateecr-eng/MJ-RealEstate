import T from "@/components/language/T";

/** Marks made-up entries so nobody mistakes them for real listings or homes. */
export default function SampleTag() {
  return (
    <span className="inline-block border border-current px-2 py-0.5 align-middle font-sans text-sm leading-normal">
      <T en="Sample" ta="மாதிரி" />
    </span>
  );
}
