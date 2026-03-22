import { AdminDashboard } from "@/components/admin-dashboard";
import { SectionHeading } from "@/components/section-heading";

export default function AdminPage() {
  return (
    <section className="section-shell">
      <SectionHeading
        eyebrow="Admin Space"
        title="Content & Gallery Management"
        description="Update text, manage gallery images, and control what appears on the website—all from one simple dashboard."
      />
      <AdminDashboard />
    </section>
  );
}
