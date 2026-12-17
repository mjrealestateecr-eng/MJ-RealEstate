import T from "@/components/language/T";
import { faqs } from "@/data/guide";

export default function Faq() {
  return (
    <section className="gutter section">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 className="h-xl">
            <T en="Questions buyers ask" ta="வாங்குவோர் கேட்கும் கேள்விகள்" />
          </h2>
          <p className="mt-5 max-w-xs text-slate">
            <T
              en="General information, not legal advice. Have a property lawyer check any purchase."
              ta="இது பொதுத் தகவல் மட்டுமே, சட்ட ஆலோசனை அல்ல. வாங்கும் முன் வழக்கறிஞரிடம் சரிபாருங்கள்."
            />
          </p>
        </div>
        <div className="border-b border-line md:col-span-7 md:col-start-6">
          {faqs.map(({ question, answer }) => (
            <details key={question.en} className="group border-t border-line">
              <summary className="h-md flex list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <T {...question} />
                <span className="relative size-4 shrink-0" aria-hidden="true">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-navy" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-navy transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 text-slate">
                <T {...answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
