import { legalLinks, nav, site } from "@/content";

export function Footer() {
  return (
    <footer className="border-t border-line/60 bg-night">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-mist md:flex-row md:items-center md:justify-between">
        <p>
          <span className="font-semibold text-snow">{site.name}</span>
          <span className="mx-2">/</span>
          {site.business}
        </p>
        <nav className="flex flex-wrap gap-x-6 gap-y-3">
          {[...nav, ...legalLinks].map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-snow">
              {item.label}
            </a>
          ))}
        </nav>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
