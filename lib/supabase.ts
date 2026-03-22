import { createClient } from "@supabase/supabase-js";

export const SUPABASE_GALLERY_BUCKET = "gallery";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured() {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

export function createSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Missing Supabase environment variables.");
  }

  return createClient(supabaseUrl, supabaseAnonKey);
}

export type SiteContentRecord = {
  id: number;
  school_name: string;
  tagline: string;
  home_hero_title: string;
  home_intro: string;
  school_experience_title: string;
  school_experience_description: string;
  school_experience_item_1: string;
  school_experience_item_2: string;
  school_experience_item_3: string;
  about_page_title: string;
  about_page_description: string;
  about_philosophy_title: string;
  about_philosophy_body: string;
  about_point_1: string;
  about_point_2: string;
  about_point_3: string;
  contact_page_title: string;
  contact_page_description: string;
  contact_inquiry_title: string;
  contact_inquiry_body: string;
  contact_email: string;
  contact_phone: string;
  location: string;
  whatsapp_number: string;
  updated_at: string;
};

export type DanceFormRecord = {
  id: string;
  slug: string;
  name: string;
  origin: string;
  description: string;
  highlight_1: string;
  highlight_2: string;
  highlight_3: string;
  image_url: string;
  sort_order: number;
};

export type GalleryImageRecord = {
  id: string;
  title: string;
  category: string;
  blurb: string;
  image_path: string;
  is_published: boolean;
  created_at: string;
};
