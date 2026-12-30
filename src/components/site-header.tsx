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
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-heading text-2xl font-medium tracking-tight"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            aria-hidden
            className="size-96 shrink-0 text-foreground"
          >
            <path
              d="M4 23H28 M10 23a6 6 0 0 1 12 0 M16 7v4 M6 12l3 3 M26 12l-3 3 M3 18l3 1 M29 18l-3 1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-3xl">s54a</span>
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
