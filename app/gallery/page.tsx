import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { fetchGalleryImages } from "@/lib/supabase-content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function GalleryPage() {
  const galleryImages = await fetchGalleryImages({ publishedOnly: true });

  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Gallery"
        title="Moments of Grace"
        description="Explore a collection of performances, practice moments, and expressions that reflect the spirit and dedication of our dance journey."
      />

      {galleryImages.length ? (
        <div className="mt-10 grid auto-rows-[260px] gap-6 md:grid-cols-3">
          {galleryImages.map((item, index) => (
            <article
              key={item.id}
              className={`group relative overflow-hidden rounded-[2rem] bg-[#d9c2ad] shadow-soft ${
                index === 0 ? "md:col-span-2 md:row-span-2 md:min-h-[540px]" : ""
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f1a17]/75 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.28em] text-white/70">{item.category}</p>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/85">{item.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="card-surface mt-10 p-10 text-center shadow-soft">
          <p className="eyebrow">Gallery Empty</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink">
            Publish images from the admin dashboard to display them here.
          </h2>
          <p className="body-copy mt-4">
            Once Supabase is configured and at least one image is marked published, this gallery will render it
            automatically.
          </p>
        </div>
      )}
    </section>
  );
}
