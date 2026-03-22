import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { galleryPreview } from "@/lib/site-data";
import { fetchDanceForms, fetchGalleryImages, fetchSiteContent } from "@/lib/supabase-content";

export default async function HomePage() {
  const [content, forms, galleryImages] = await Promise.all([
    fetchSiteContent(),
    fetchDanceForms(),
    fetchGalleryImages({ publishedOnly: true, limit: 3 })
  ]);

  const previewItems = galleryImages.length
    ? galleryImages.map((item, index) => ({
        id: item.id,
        title: item.category,
        description: item.blurb,
        imageUrl: item.imageUrl,
        tone: galleryPreview[index % galleryPreview.length]?.tone ?? galleryPreview[0].tone
      }))
    : galleryPreview.map((item, index) => ({
        id: `fallback-${index}`,
        title: item.category,
        description: item.description,
        imageUrl: "",
        tone: item.tone
      }));

  return (
    <>
      <section className="section-shell pb-8 pt-14 md:pb-12 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">{content.schoolName}</p>
            <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-none text-ink md:text-7xl">
              {content.homeHeroTitle}
            </h1>
            <p className="body-copy mt-6 max-w-2xl">{content.homeIntro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/dance-forms"
                className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5b2020]"
              >
                Explore Dance Forms
              </Link>
              <Link
                href="/admin"
                className="rounded-full border border-maroon/20 bg-white/60 px-6 py-3 text-sm font-semibold text-maroon transition hover:bg-white"
              >
                Open Admin Space
              </Link>
            </div>
          </div>

          <div className="card-surface relative overflow-hidden p-6 shadow-soft">
            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#9ab59a]/20 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#b7c8ae]/24 blur-3xl" />
            <div className="relative grid gap-4">
              <div className="rounded-[1.75rem] bg-gradient-to-br from-[#5e7661] via-[#7f9980] to-[#b8c9ab] p-8 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-white/75">Classical Dance Excellence</p>
                <p className="mt-6 font-[family-name:var(--font-display)] text-4xl">
                  {forms.map((item) => item.name).join(" and ")}
                </p>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/85">{content.tagline}</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {forms.map((item) => (
                  <div key={item.slug} className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5">
                    <p className="text-xs uppercase tracking-[0.26em] text-maroon/60">{item.origin}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-ink">{item.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-ink/70">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="School Experience"
          title={content.schoolExperienceTitle}
          description={content.schoolExperienceDescription}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {content.schoolExperienceItems.map((item, index) => (
            <div key={`experience-${index}`} className="card-surface p-6 shadow-soft">
              <p className="text-lg leading-8 text-ink/80">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="Gallery Preview"
          title="A Glimpse of Our Journey"
          description="A glimpse into our journey of training, performance, and growth—capturing the grace, dedication, and expression of every dancer."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {previewItems.map((item) => (
            <div
              key={item.id}
              className={`relative min-h-80 overflow-hidden rounded-[2rem] bg-gradient-to-br ${item.tone} p-6 text-white shadow-soft`}
            >
              {item.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.imageUrl} alt={item.title} className="absolute inset-0 h-full w-full object-cover" />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f1a17]/80 via-[#1f1a17]/20 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end">
                <h3 className="max-w-[14rem] font-[family-name:var(--font-display)] text-4xl leading-tight">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/85">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
