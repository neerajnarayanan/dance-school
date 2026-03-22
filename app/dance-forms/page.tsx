import { SectionHeading } from "@/components/section-heading";
import { fetchDanceForms } from "@/lib/supabase-content";

export default async function DanceFormsPage() {
  const forms = await fetchDanceForms();

  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Dance Forms"
        title="Two classical forms, each with its own vocabulary, emotional range, and stage language."
        description="The Grace of Mohiniyattam, The Power of Bharatanatyam !"
      />

      <div className="mt-10 grid gap-6">
        {forms.map((item) => (
          <article
            key={item.slug}
            className="card-surface grid gap-8 overflow-hidden p-8 shadow-soft lg:grid-cols-[0.45fr_0.55fr]"
          >
            <div className="relative min-h-72 overflow-hidden rounded-[1.75rem] bg-[#dbe6d8]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="eyebrow">{item.origin}</p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-5xl text-ink">{item.name}</h2>
              <p className="body-copy mt-5">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {item.highlights.map((highlight, index) => (
                  <span
                    key={`${item.slug}-highlight-${index}`}
                    className="rounded-full border border-maroon/15 bg-white/80 px-4 py-2 text-sm font-medium text-maroon"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
