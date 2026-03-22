export function SiteFooter() {
  return (
    <footer className="border-t border-[#d7e1d2] bg-[#e7efe3]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-ink/70 md:px-10 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Samanvaya Classical Dance School</p>
        <p>Rooted in tradition. Guided by grace.</p>
      </div>
    </footer>
  );
}
