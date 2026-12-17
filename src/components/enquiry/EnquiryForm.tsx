import { site } from "@/data/site";
import TallyForm from "./TallyForm";
import WhatsAppForm from "./WhatsAppForm";

export default function EnquiryForm({ project }: { project?: string }) {
  return site.tallyFormId ? (
    <TallyForm formId={site.tallyFormId} project={project} />
  ) : (
    <WhatsAppForm project={project} />
  );
}
