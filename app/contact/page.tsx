import { SectionHeading } from "@/components/section-heading";
import { fetchSiteContent } from "@/lib/supabase-content";

export default async function ContactPage() {
  const content = await fetchSiteContent();
  const whatsappDigits = content.whatsappNumber.replace(/\D/g, "");
  const formattedWhatsappNumber =
    whatsappDigits.length === 10 ? `91${whatsappDigits}` : whatsappDigits;
  const mapsHref =
    "https://www.google.com/maps/search/?api=1&query=Irinave%2C+Kannur%2C+Kerala";
  const whatsappText = encodeURIComponent(
    "Hello, I would like to know more about classes at Samanvaya."
  );
  const whatsappHref = `https://wa.me/${formattedWhatsappNumber}?text=${whatsappText}`;

  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Contact"
        title={content.contactPageTitle}
        description={content.contactPageDescription}
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="card-surface p-8 shadow-soft">
          <p className="font-[family-name:var(--font-display)] text-4xl text-ink">Contact details</p>
          <div className="mt-6 space-y-4 text-base text-ink/80">
            <p>Email: {content.contactEmail}</p>
            <p>Phone: {content.contactPhone}</p>
            <p>Location: Irinave, Kannur, Kerala</p>
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-[#4f7a58]/20 bg-white px-5 py-3 text-sm font-semibold text-[#4f7a58] transition hover:bg-[#eef5ed]"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="card-surface p-8 shadow-soft">
          <p className="font-[family-name:var(--font-display)] text-4xl text-ink">{content.contactInquiryTitle}</p>
          <p className="body-copy mt-5">{content.contactInquiryBody}</p>
          <div className="mt-8">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-[#4f7a58] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#406449]"
            >
              Chat on WhatsApp
            </a>
          </div>
          <p className="mt-4 text-sm text-ink/60">WhatsApp: {content.whatsappNumber}</p>
        </div>
      </div>
    </section>
  );
}
