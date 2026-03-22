"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import {
  DanceFormInput,
  fallbackDanceForms,
  fallbackSiteContent,
  fetchDanceForms,
  fetchGalleryImages,
  fetchSiteContent,
  GalleryImage,
  SiteContentInput
} from "@/lib/supabase-content";
import { createSupabaseClient, isSupabaseConfigured, SUPABASE_GALLERY_BUCKET } from "@/lib/supabase";

type GalleryItemState = {
  id: string;
  title: string;
  category: string;
  blurb: string;
  status: "Published" | "Draft";
  source: string;
  imageUrl?: string;
  imagePath?: string;
};

const contentSections = [
  { id: "overview", label: "Overview" },
  { id: "content", label: "Site Content" },
  { id: "gallery", label: "Gallery" },
  { id: "forms", label: "Dance Forms" }
] as const;

function mapGalleryItem(item: GalleryImage): GalleryItemState {
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    blurb: item.blurb,
    status: item.isPublished ? "Published" : "Draft",
    source: new Date(item.createdAt).toLocaleDateString(),
    imageUrl: item.imageUrl,
    imagePath: item.imagePath
  };
}

export function AdminDashboard() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [activeSection, setActiveSection] =
    useState<(typeof contentSections)[number]["id"]>("overview");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [content, setContent] = useState<SiteContentInput>(fallbackSiteContent);
  const [forms, setForms] = useState<DanceFormInput[]>(fallbackDanceForms);
  const [gallery, setGallery] = useState<GalleryItemState[]>([]);
  const [notice, setNotice] = useState("Connect Supabase credentials to activate persistent admin updates.");
  const [isLoading, setIsLoading] = useState(true);
  const [isSavingContent, setIsSavingContent] = useState(false);
  const [isSavingForms, setIsSavingForms] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      if (!isSupabaseConfigured()) {
        setNotice("Supabase is not configured yet. Add .env.local values to enable admin login and saved uploads.");
        setIsLoading(false);
        return;
      }

      try {
        const supabase = createSupabaseClient();
        const [{ data: authData }, siteContent, danceFormRows, galleryImages] = await Promise.all([
          supabase.auth.getSession(),
          fetchSiteContent(),
          fetchDanceForms(),
          fetchGalleryImages()
        ]);

        if (!isMounted) {
          return;
        }

        setIsSignedIn(Boolean(authData.session));
        setContent(siteContent);
        setForms(danceFormRows);
        setGallery(galleryImages.map(mapGalleryItem));
        setNotice(
          authData.session
            ? "Connected to Supabase. Admin changes now save to your database and storage."
            : "Supabase connected. Sign in with your admin account to manage content."
        );
      } catch (error) {
        if (!isMounted) {
          return;
        }

        const message = error instanceof Error ? error.message : "Unable to connect to Supabase.";
        setNotice(message);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  function updateContentField<K extends keyof SiteContentInput>(key: K, value: SiteContentInput[K]) {
    setContent((current) => ({ ...current, [key]: value }));
  }

  function updateListItem(key: "schoolExperienceItems" | "aboutPoints", index: number, value: string) {
    setContent((current) => ({
      ...current,
      [key]: current[key].map((item, itemIndex) => (itemIndex === index ? value : item))
    }));
  }

  function updateFormField(index: number, key: keyof DanceFormInput, value: string | string[]) {
    setForms((current) =>
      current.map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item))
    );
  }

  async function refreshGallery() {
    const galleryImages = await fetchGalleryImages();
    setGallery(galleryImages.map(mapGalleryItem));
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isSupabaseConfigured()) {
      setNotice("Add Supabase environment variables before using admin login.");
      return;
    }

    try {
      const supabase = createSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword
      });

      if (error) {
        throw error;
      }

      setIsSignedIn(true);
      await refreshGallery();
      setLoginPassword("");
      setNotice(`Signed in as ${loginEmail}.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to sign in.";
      setNotice(message);
    }
  }

  async function handleLogout() {
    if (!isSupabaseConfigured()) {
      setIsSignedIn(false);
      return;
    }

    const supabase = createSupabaseClient();
    await supabase.auth.signOut();
    setIsSignedIn(false);
    setNotice("Signed out.");
  }

  async function handleContentSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isSupabaseConfigured()) {
      setNotice("Add Supabase configuration before saving content.");
      return;
    }

    setIsSavingContent(true);

    try {
      const supabase = createSupabaseClient();
      const payload = {
        id: 1,
        school_name: content.schoolName,
        tagline: content.tagline,
        intro: content.homeIntro,
        about: content.aboutPhilosophyBody,
        home_hero_title: content.homeHeroTitle,
        home_intro: content.homeIntro,
        school_experience_title: content.schoolExperienceTitle,
        school_experience_description: content.schoolExperienceDescription,
        school_experience_item_1: content.schoolExperienceItems[0] ?? "",
        school_experience_item_2: content.schoolExperienceItems[1] ?? "",
        school_experience_item_3: content.schoolExperienceItems[2] ?? "",
        about_page_title: content.aboutPageTitle,
        about_page_description: content.aboutPageDescription,
        about_philosophy_title: content.aboutPhilosophyTitle,
        about_philosophy_body: content.aboutPhilosophyBody,
        about_point_1: content.aboutPoints[0] ?? "",
        about_point_2: content.aboutPoints[1] ?? "",
        about_point_3: content.aboutPoints[2] ?? "",
        contact_page_title: content.contactPageTitle,
        contact_page_description: content.contactPageDescription,
        contact_inquiry_title: content.contactInquiryTitle,
        contact_inquiry_body: content.contactInquiryBody,
        contact_email: content.contactEmail,
        contact_phone: content.contactPhone,
        location: content.location,
        whatsapp_number: content.whatsappNumber
      };

      const { error } = await supabase.from("site_content").upsert(payload, { onConflict: "id" });

      if (error) {
        throw error;
      }

      setNotice("Site content saved successfully.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save content.";
      setNotice(message);
    } finally {
      setIsSavingContent(false);
    }
  }

  async function handleFormsSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isSupabaseConfigured()) {
      setNotice("Add Supabase configuration before saving dance forms.");
      return;
    }

    setIsSavingForms(true);

    try {
      const supabase = createSupabaseClient();
      const payload = forms.map((item, index) => ({
        slug: item.slug,
        name: item.name,
        origin: item.origin,
        description: item.description,
        highlight_1: item.highlights[0] ?? "",
        highlight_2: item.highlights[1] ?? "",
        highlight_3: item.highlights[2] ?? "",
        image_url: item.imageUrl,
        sort_order: index + 1
      }));

      const { error } = await supabase.from("dance_forms").upsert(payload, { onConflict: "slug" });

      if (error) {
        throw error;
      }

      setNotice("Dance form content saved successfully.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save dance forms.";
      setNotice(message);
    } finally {
      setIsSavingForms(false);
    }
  }

  async function handleGalleryUpload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);

    if (!files.length) {
      return;
    }

    if (!isSupabaseConfigured()) {
      setNotice("Add Supabase configuration before uploading images.");
      return;
    }

    setIsUploading(true);

    try {
      const supabase = createSupabaseClient();

      for (const file of files) {
        const extension = file.name.split(".").pop() ?? "jpg";
        const sanitizedName = file.name
          .replace(/\.[^.]+$/, "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        const cleanTitle = file.name.replace(/\.[^.]+$/, "");
        const imagePath = `${Date.now()}-${sanitizedName}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from(SUPABASE_GALLERY_BUCKET)
          .upload(imagePath, file, { upsert: false });

        if (uploadError) {
          throw uploadError;
        }

        const { error: insertError } = await supabase.from("gallery_images").insert({
          title: cleanTitle,
          category: "Recent Performances",
          blurb: `A recent Samanvaya moment featuring ${cleanTitle.toLowerCase()}.`,
          image_path: imagePath,
          is_published: false
        });

        if (insertError) {
          throw insertError;
        }
      }

      await refreshGallery();
      setNotice(`${files.length} image file${files.length > 1 ? "s" : ""} uploaded to Supabase storage.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to upload images.";
      setNotice(message);
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  }

  async function updateGalleryField(id: string, field: "title" | "category" | "blurb", value: string) {
    setGallery((current) => current.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  }

  async function saveGalleryDetails(id: string) {
    if (!isSupabaseConfigured()) {
      setNotice("Add Supabase configuration before saving gallery details.");
      return;
    }

    const item = gallery.find((entry) => entry.id === id);
    if (!item) return;

    try {
      const supabase = createSupabaseClient();
      const { error } = await supabase
        .from("gallery_images")
        .update({ title: item.title, category: item.category, blurb: item.blurb })
        .eq("id", id);

      if (error) throw error;
      setNotice("Gallery details saved.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save gallery details.";
      setNotice(message);
    }
  }

  async function toggleGalleryStatus(id: string) {
    if (!isSupabaseConfigured()) {
      setNotice("Add Supabase configuration before changing publish status.");
      return;
    }

    const item = gallery.find((entry) => entry.id === id);
    if (!item) return;

    try {
      const supabase = createSupabaseClient();
      const nextStatus = item.status !== "Published";
      const { error } = await supabase.from("gallery_images").update({ is_published: nextStatus }).eq("id", id);

      if (error) throw error;

      setGallery((current) =>
        current.map((entry) =>
          entry.id === id ? { ...entry, status: nextStatus ? "Published" : "Draft" } : entry
        )
      );
      setNotice(`Gallery item updated to ${nextStatus ? "Published" : "Draft"}.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update gallery item.";
      setNotice(message);
    }
  }

  async function deleteGalleryItem(id: string) {
    if (!isSupabaseConfigured()) {
      setNotice("Add Supabase configuration before deleting images.");
      return;
    }

    const item = gallery.find((entry) => entry.id === id);
    if (!item) return;

    try {
      const supabase = createSupabaseClient();

      if (item.imagePath) {
        const { error: storageError } = await supabase.storage.from(SUPABASE_GALLERY_BUCKET).remove([item.imagePath]);
        if (storageError) throw storageError;
      }

      const { error } = await supabase.from("gallery_images").delete().eq("id", id);
      if (error) throw error;

      setGallery((current) => current.filter((entry) => entry.id !== id));
      setNotice("Gallery image deleted.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to delete gallery image.";
      setNotice(message);
    }
  }

  const publishedCount = gallery.filter((item) => item.status === "Published").length;

  return (
    <div className="mt-10 grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="card-surface h-fit p-6 shadow-soft">
        <p className="eyebrow">Admin Navigation</p>
        <div className="mt-5 grid gap-2">
          {contentSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              className={`rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeSection === section.id ? "bg-maroon text-white" : "bg-white/70 text-ink/75 hover:bg-white"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-[1.5rem] border border-maroon/10 bg-[#f4e6dc] p-4">
          <p className="text-sm font-semibold text-maroon">Status</p>
          <p className="mt-2 text-sm leading-6 text-ink/75">{isLoading ? "Loading admin data..." : notice}</p>
        </div>
      </aside>

      <div className="grid gap-6">
        {!isSignedIn ? (
          <section className="card-surface p-8 shadow-soft">
            <p className="eyebrow">Admin Login</p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-5xl text-ink">
              Secure the publishing side of Samanvaya.
            </h2>
            <form onSubmit={handleLogin} className="mt-8 grid gap-5 md:max-w-xl">
              <input
                type="email"
                value={loginEmail}
                onChange={(event) => setLoginEmail(event.target.value)}
                placeholder="Admin email"
                className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
              />
              <input
                type="password"
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                placeholder="Password"
                className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
              />
              <button
                type="submit"
                disabled={!loginEmail || !loginPassword}
                className="w-fit rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white disabled:bg-maroon/40"
              >
                Enter Admin Dashboard
              </button>
            </form>
          </section>
        ) : (
          <section className="flex justify-end">
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-ink/10 bg-white/70 px-5 py-3 text-sm font-semibold text-ink/75"
            >
              Sign Out
            </button>
          </section>
        )}

        <section className="grid gap-6 md:grid-cols-3">
          <div className="card-surface p-6 shadow-soft">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-maroon/60">Published Images</p>
            <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-ink">{publishedCount}</p>
          </div>
          <div className="card-surface p-6 shadow-soft">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-maroon/60">Dance Forms</p>
            <p className="mt-4 font-[family-name:var(--font-display)] text-5xl text-ink">{forms.length}</p>
          </div>
          <div className="card-surface p-6 shadow-soft">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-maroon/60">Editable Sections</p>
            <p className="mt-4 text-lg leading-7 text-ink/75">Home, About, Contact, Dance Forms, and Gallery</p>
          </div>
        </section>

        <section className="card-surface p-8 shadow-soft">
          {activeSection === "overview" ? (
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="eyebrow">Overview</p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-5xl text-ink">
                  Every current page section is now designed to be editable from admin.
                </h2>
                <p className="body-copy mt-5 max-w-2xl">
                  Use Site Content for home, about, and contact copy. Use Dance Forms for Mohiniyattam and
                  Bharatanatyam content and images. Use Gallery to control the attraction-focused image labels shown to
                  new students.
                </p>
              </div>
            </div>
          ) : null}

          {activeSection === "content" ? (
            <form onSubmit={handleContentSave} className="grid gap-6">
              <div>
                <p className="eyebrow">Site Content</p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-5xl text-ink">
                  Edit the live text across Home, About, and Contact.
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {[
                  ["schoolName", "School Name"],
                  ["tagline", "Tagline"],
                  ["homeHeroTitle", "Home Hero Title"],
                  ["schoolExperienceTitle", "School Experience Title"],
                  ["aboutPageTitle", "About Page Title"],
                  ["aboutPhilosophyTitle", "About Philosophy Title"],
                  ["contactPageTitle", "Contact Page Title"],
                  ["contactInquiryTitle", "Contact Inquiry Title"],
                  ["contactEmail", "Contact Email"],
                  ["contactPhone", "Contact Phone"],
                  ["location", "Location"],
                  ["whatsappNumber", "WhatsApp Number"]
                ].map(([key, label]) => (
                  <label key={key} className="grid gap-2 text-sm font-medium text-ink/80">
                    {label}
                    <input
                      value={content[key as keyof SiteContentInput] as string}
                      onChange={(event) =>
                        updateContentField(key as keyof SiteContentInput, event.target.value as never)
                      }
                      className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
                    />
                  </label>
                ))}
              </div>

              {[
                ["homeIntro", "Home Intro"],
                ["schoolExperienceDescription", "School Experience Description"],
                ["aboutPageDescription", "About Page Description"],
                ["aboutPhilosophyBody", "About Philosophy Body"],
                ["contactPageDescription", "Contact Page Description"],
                ["contactInquiryBody", "Contact Inquiry Body"]
              ].map(([key, label]) => (
                <label key={key} className="grid gap-2 text-sm font-medium text-ink/80">
                  {label}
                  <textarea
                    value={content[key as keyof SiteContentInput] as string}
                    onChange={(event) => updateContentField(key as keyof SiteContentInput, event.target.value as never)}
                    rows={4}
                    className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
                  />
                </label>
              ))}

              <div className="grid gap-4 md:grid-cols-3">
                {content.schoolExperienceItems.map((item, index) => (
                  <label key={`experience-${index}`} className="grid gap-2 text-sm font-medium text-ink/80">
                    School Experience Card {index + 1}
                    <textarea
                      value={item}
                      rows={4}
                      onChange={(event) => updateListItem("schoolExperienceItems", index, event.target.value)}
                      className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
                    />
                  </label>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {content.aboutPoints.map((item, index) => (
                  <label key={`about-point-${index}`} className="grid gap-2 text-sm font-medium text-ink/80">
                    About Point {index + 1}
                    <input
                      value={item}
                      onChange={(event) => updateListItem("aboutPoints", index, event.target.value)}
                      className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
                    />
                  </label>
                ))}
              </div>

              <button
                type="submit"
                disabled={!isSignedIn || isSavingContent}
                className="w-fit rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white disabled:bg-maroon/40"
              >
                {isSavingContent ? "Saving..." : "Save Site Content"}
              </button>
            </form>
          ) : null}

          {activeSection === "gallery" ? (
            <div className="grid gap-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="eyebrow">Gallery Manager</p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-5xl text-ink">
                    Curate inviting gallery sections for new students.
                  </h2>
                </div>

                <label
                  className={`w-fit rounded-full px-6 py-3 text-sm font-semibold text-white ${
                    isSignedIn ? "cursor-pointer bg-maroon" : "cursor-not-allowed bg-maroon/40"
                  }`}
                >
                  {isUploading ? "Uploading..." : "Select Images"}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleGalleryUpload}
                    disabled={!isSignedIn || isUploading}
                  />
                </label>
              </div>

              <div className="grid gap-4">
                {gallery.map((item) => (
                  <div key={item.id} className="rounded-[1.5rem] border border-ink/10 bg-white/75 p-5">
                    <div className="grid gap-4 md:grid-cols-[96px_1fr_auto_auto]">
                      <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-[#ead5bf]">
                        {item.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover" />
                        ) : null}
                      </div>
                      <div className="grid gap-3">
                        <input
                          value={item.title}
                          onChange={(event) => updateGalleryField(item.id, "title", event.target.value)}
                          className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm"
                          placeholder="Gallery title"
                        />
                        <input
                          value={item.category}
                          onChange={(event) => updateGalleryField(item.id, "category", event.target.value)}
                          className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm"
                          placeholder="Section label like Recent Performances"
                        />
                        <textarea
                          value={item.blurb}
                          onChange={(event) => updateGalleryField(item.id, "blurb", event.target.value)}
                          rows={3}
                          className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm"
                          placeholder="Short inviting description"
                        />
                      </div>
                      <div className="flex flex-col gap-3">
                        <span
                          className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold ${
                            item.status === "Published" ? "bg-[#e7f2ea] text-[#1e6c3a]" : "bg-[#f3e6db] text-maroon"
                          }`}
                        >
                          {item.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => saveGalleryDetails(item.id)}
                          className="rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold text-ink/70"
                        >
                          Save Text
                        </button>
                      </div>
                      <div className="flex flex-col gap-3">
                        <button
                          type="button"
                          onClick={() => toggleGalleryStatus(item.id)}
                          className="rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-white"
                        >
                          {item.status === "Published" ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteGalleryItem(item.id)}
                          className="rounded-full border border-ink/10 px-4 py-2 text-sm font-semibold text-ink/65"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeSection === "forms" ? (
            <form onSubmit={handleFormsSave} className="grid gap-6">
              <div>
                <p className="eyebrow">Dance Form Settings</p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-5xl text-ink">
                  Edit dance-form text and images.
                </h2>
              </div>

              {forms.map((item, index) => (
                <article key={item.slug} className="rounded-[1.5rem] border border-ink/10 bg-white/75 p-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <input
                      value={item.name}
                      onChange={(event) => updateFormField(index, "name", event.target.value)}
                      className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
                    />
                    <input
                      value={item.origin}
                      onChange={(event) => updateFormField(index, "origin", event.target.value)}
                      className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
                    />
                    <input
                      value={item.imageUrl}
                      onChange={(event) => updateFormField(index, "imageUrl", event.target.value)}
                      className="rounded-2xl border border-ink/10 bg-white px-4 py-3 md:col-span-2"
                      placeholder="Image URL"
                    />
                    <textarea
                      value={item.description}
                      rows={4}
                      onChange={(event) => updateFormField(index, "description", event.target.value)}
                      className="rounded-2xl border border-ink/10 bg-white px-4 py-3 md:col-span-2"
                    />
                    {item.highlights.map((highlight, highlightIndex) => (
                      <input
                        key={`${item.slug}-${highlightIndex}`}
                        value={highlight}
                        onChange={(event) =>
                          updateFormField(
                            index,
                            "highlights",
                            item.highlights.map((entry, entryIndex) =>
                              entryIndex === highlightIndex ? event.target.value : entry
                            )
                          )
                        }
                        className="rounded-2xl border border-ink/10 bg-white px-4 py-3"
                        placeholder={`Highlight ${highlightIndex + 1}`}
                      />
                    ))}
                  </div>
                </article>
              ))}

              <button
                type="submit"
                disabled={!isSignedIn || isSavingForms}
                className="w-fit rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-white disabled:bg-maroon/40"
              >
                {isSavingForms ? "Saving..." : "Save Dance Forms"}
              </button>
            </form>
          ) : null}
        </section>
      </div>
    </div>
  );
}
