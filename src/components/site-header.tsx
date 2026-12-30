import { Link, NavLink } from "react-router";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "text-sm transition-colors hover:text-foreground",
    isActive ? "text-foreground" : "text-muted-foreground",
  );

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link to="/" className="font-heading text-xl font-medium">
          {site.name}
        </Link>
        <nav className="flex items-center gap-5">
          <NavLink to="/blog" className={navClass}>
            Blog
          </NavLink>
          {site.resume ? (
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className={navClass({ isActive: false })}
            >
              Resume
            </a>
          ) : null}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
