import T from "@/components/language/T";
import Photo, { type PhotoData } from "@/components/ui/Photo";

export default function FloorPlans({ plans }: { plans: PhotoData[] }) {
  return (
    <section className="gutter section bg-white">
      <h2 className="h-lg">
        <T en="Floor plans" ta="தள வரைபடங்கள்" />
      </h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {plans.map((plan) => (
          <Photo
            key={plan.src}
            photo={plan}
            sizes="(max-width: 767px) 100vw, 45vw"
            className="aspect-4/3"
            imageClassName="object-contain!"
          />
        ))}
      </div>
    </section>
  );
}
