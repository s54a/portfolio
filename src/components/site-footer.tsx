import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-5xl px-6 pt-24 pb-10">
      <div className="flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {site.name}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {social.label}
            </a>
          ))}
          <a href="/rss.xml" className="transition-colors hover:text-foreground">
            RSS
          </a>
        </div>
      </div>
    </footer>
  );
}
