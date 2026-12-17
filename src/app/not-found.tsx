import T from "@/components/language/T";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="gutter page-top min-h-[80svh] pb-24">
      <h1 className="h-hero max-w-[14ch] ta:max-w-[22ch]">
        <T en="This page is not here" ta="இந்தப் பக்கம் இல்லை" />
      </h1>
      <p className="mt-6 max-w-md text-lg text-slate">
        <T
          en="The link may be old, or the land may be sold."
          ta="இணைப்பு பழையதாக இருக்கலாம், அல்லது நிலம் விற்கப்பட்டிருக்கலாம்."
        />
      </p>
      <Button href="/land" variant="navy" className="mt-8">
        <T en="See the land" ta="நிலங்களைக் காண" />
      </Button>
    </section>
  );
}
