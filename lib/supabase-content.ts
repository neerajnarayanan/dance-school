import { danceForms, siteContent } from "@/lib/site-data";
import {
  createSupabaseClient,
  DanceFormRecord,
  GalleryImageRecord,
  isSupabaseConfigured,
  SiteContentRecord,
  SUPABASE_GALLERY_BUCKET
} from "@/lib/supabase";

export type SiteContentInput = typeof siteContent;
export type DanceFormInput = (typeof danceForms)[number];

export type GalleryImage = {
  id: string;
  title: string;
  category: string;
  blurb: string;
  imageUrl: string;
  imagePath: string;
  isPublished: boolean;
  createdAt: string;
};

export const fallbackSiteContent: SiteContentInput = siteContent;
export const fallbackDanceForms: DanceFormInput[] = danceForms;

function safeText(value: string | null | undefined, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function mapSiteContent(record: SiteContentRecord | null): SiteContentInput {
  if (!record) {
    return fallbackSiteContent;
  }

  return {
    schoolName: safeText(record.school_name, fallbackSiteContent.schoolName),
    tagline: safeText(record.tagline, fallbackSiteContent.tagline),
    homeHeroTitle: safeText(record.home_hero_title, fallbackSiteContent.homeHeroTitle),
    homeIntro: safeText(record.home_intro, fallbackSiteContent.homeIntro),
    schoolExperienceTitle: safeText(record.school_experience_title, fallbackSiteContent.schoolExperienceTitle),
    schoolExperienceDescription: safeText(
      record.school_experience_description,
      fallbackSiteContent.schoolExperienceDescription
    ),
    schoolExperienceItems: [
      safeText(record.school_experience_item_1, fallbackSiteContent.schoolExperienceItems[0]),
      safeText(record.school_experience_item_2, fallbackSiteContent.schoolExperienceItems[1]),
      safeText(record.school_experience_item_3, fallbackSiteContent.schoolExperienceItems[2])
    ],
    aboutPageTitle: safeText(record.about_page_title, fallbackSiteContent.aboutPageTitle),
    aboutPageDescription: safeText(record.about_page_description, fallbackSiteContent.aboutPageDescription),
    aboutPhilosophyTitle: safeText(record.about_philosophy_title, fallbackSiteContent.aboutPhilosophyTitle),
    aboutPhilosophyBody: safeText(record.about_philosophy_body, fallbackSiteContent.aboutPhilosophyBody),
    aboutPoints: [
      safeText(record.about_point_1, fallbackSiteContent.aboutPoints[0]),
      safeText(record.about_point_2, fallbackSiteContent.aboutPoints[1]),
      safeText(record.about_point_3, fallbackSiteContent.aboutPoints[2])
    ],
    contactPageTitle: safeText(record.contact_page_title, fallbackSiteContent.contactPageTitle),
    contactPageDescription: safeText(record.contact_page_description, fallbackSiteContent.contactPageDescription),
    contactInquiryTitle: safeText(record.contact_inquiry_title, fallbackSiteContent.contactInquiryTitle),
    contactInquiryBody: safeText(record.contact_inquiry_body, fallbackSiteContent.contactInquiryBody),
    contactEmail: safeText(record.contact_email, fallbackSiteContent.contactEmail),
    contactPhone: safeText(record.contact_phone, fallbackSiteContent.contactPhone),
    location: safeText(record.location, fallbackSiteContent.location),
    whatsappNumber: safeText(record.whatsapp_number, fallbackSiteContent.whatsappNumber)
  };
}

function mapDanceForm(record: DanceFormRecord): DanceFormInput {
  return {
    slug: safeText(record.slug),
    name: safeText(record.name),
    origin: safeText(record.origin),
    description: safeText(record.description),
    highlights: [
      safeText(record.highlight_1, ""),
      safeText(record.highlight_2, ""),
      safeText(record.highlight_3, "")
    ],
    imageUrl: safeText(record.image_url)
  };
}

function getPublicImageUrl(imagePath: string) {
  const supabase = createSupabaseClient();
  const { data } = supabase.storage.from(SUPABASE_GALLERY_BUCKET).getPublicUrl(imagePath);
  return data.publicUrl;
}

function mapGalleryImages(records: GalleryImageRecord[]): GalleryImage[] {
  return records.map((record) => ({
    id: record.id,
    title: safeText(record.title),
    category: safeText(record.category, "Recent Performances"),
    blurb: safeText(record.blurb),
    imagePath: safeText(record.image_path),
    imageUrl: getPublicImageUrl(record.image_path),
    isPublished: record.is_published,
    createdAt: record.created_at
  }));
}

export async function fetchSiteContent() {
  if (!isSupabaseConfigured()) {
    return fallbackSiteContent;
  }

  const supabase = createSupabaseClient();
  const { data, error } = await supabase.from("site_content").select("*").eq("id", 1).maybeSingle();

  if (error) {
    return fallbackSiteContent;
  }

  return mapSiteContent((data as SiteContentRecord | null) ?? null);
}

export async function fetchDanceForms() {
  if (!isSupabaseConfigured()) {
    return fallbackDanceForms;
  }

  const supabase = createSupabaseClient();
  const { data, error } = await supabase.from("dance_forms").select("*").order("sort_order", { ascending: true });

  if (error || !data?.length) {
    return fallbackDanceForms;
  }

  return (data as DanceFormRecord[]).map(mapDanceForm);
}

export async function fetchGalleryImages(options?: { publishedOnly?: boolean; limit?: number }) {
  if (!isSupabaseConfigured()) {
    return [] as GalleryImage[];
  }

  const supabase = createSupabaseClient();
  let query = supabase.from("gallery_images").select("*").order("created_at", { ascending: false });

  if (options?.publishedOnly) {
    query = query.eq("is_published", true);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;

  if (error || !data) {
    return [] as GalleryImage[];
  }

  return mapGalleryImages(data as GalleryImageRecord[]);
}
