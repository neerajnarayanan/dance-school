import { SectionHeading } from "@/components/section-heading";
import { fetchSiteContent } from "@/lib/supabase-content";

export default async function AboutPage() {
  const content = await fetchSiteContent();

  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="About Samanvaya"
        title={content.aboutPageTitle}
        description={content.aboutPageDescription}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="card-surface p-8 shadow-soft">
          <p className="font-[family-name:var(--font-display)] text-4xl text-ink">{content.aboutPhilosophyTitle}</p>
          <p className="body-copy mt-5">{content.aboutPhilosophyBody}</p>
        </div>

        <div className="grid gap-5">
          {content.aboutPoints.map((item, index) => (
            <div key={`about-point-${index}`} className="rounded-[1.75rem] border border-ink/10 bg-white/70 p-6">
              <p className="text-2xl font-semibold text-maroon">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
