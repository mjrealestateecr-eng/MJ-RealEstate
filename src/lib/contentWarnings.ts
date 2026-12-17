import { landParcels } from "@/data/land";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";

/** Prints what still needs attention each time the site is built. Visitors never see this. */
export function printContentWarnings() {
  const warnings = [
    ...projects
      .filter(({ status, rera, sample }) => status !== "Completed" && !rera && !sample)
      .map(({ name }) => `RERA details are missing for "${name.en}". Do not publish it without them.`),
    ...projects.filter(({ sample }) => sample).map(({ name }) => `Sample home: "${name.en}"`),
    ...landParcels.filter(({ sample }) => sample).map(({ name }) => `Sample land: "${name.en}"`),
    testimonials.some(({ sample }) => sample) && "Client words are sample text.",
    !site.proprietor.noteApproved && "The proprietor's note is not approved yet.",
    !site.domain && "No domain is set, so search engines are told to stay away.",
    !site.tallyFormId && "No Tally form ID. The WhatsApp form is used instead.",
  ].filter(Boolean);

  if (warnings.length > 0) {
    console.warn(`\nBefore launch:\n${warnings.map((warning) => `  - ${warning}`).join("\n")}\n`);
  }
}
