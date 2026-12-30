import { ArrowUpRight, Download } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { pageMeta } from "@/lib/meta";
import { getPosts } from "@/lib/posts.server";
import { site } from "@/lib/site";

export const meta = () => pageMeta({});

export async function loader() {
  const posts = await getPosts({ includeDrafts: import.meta.env.DEV });
  return { posts: posts.slice(0, 3) };
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-0.5 underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
    >
      {children}
      <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden />
    </a>
  );
}

export default function Home() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <main className="relative mx-auto max-w-5xl px-6">
      <img
        src="/graphics/sun.webp"
        alt=""
        aria-hidden
        className="sun-in pointer-events-none absolute -top-4 -right-16 -z-10 w-[15rem] mix-blend-multiply select-none min-[440px]:w-[17rem] sm:-top-16 sm:-right-24 sm:w-[28rem] lg:-right-40 lg:w-[36rem] dark:opacity-80 dark:mix-blend-screen dark:invert"
      />

      <header className="pt-20 sm:pt-32">
        <h1
          className="rise font-heading text-6xl leading-[0.95] font-medium tracking-tight sm:text-8xl"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          Sooraj
          <br />
          Gupta
        </h1>
        <p className="rise mt-6 text-muted-foreground" style={{ "--i": 1 } as React.CSSProperties}>
          {site.role}
        </p>
        {site.resume ? (
          <div className="rise mt-5" style={{ "--i": 1 } as React.CSSProperties}>
            <a
              href={site.resume}
              download="Sooraj_Gupta_Resume_2027.pdf"
              className="inline-flex items-center gap-2 text-sm underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            >
              <Download className="size-3.5 text-muted-foreground" aria-hidden />
              Download resume
            </a>
          </div>
        ) : null}
      </header>

      <div
        className="rise mt-14 grid gap-8 md:grid-cols-[10rem_1fr]"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <div>
          {site.photo ? (
            <img
              src={site.photo}
              alt={site.name}
              width={160}
              height={200}
              className="aspect-[4/5] w-32 rounded-sm object-cover md:w-full"
            />
          ) : null}
        </div>
        <div className="max-w-xl space-y-4 text-lg leading-relaxed">
          {site.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <Section label="Work" index={3}>
        <ul className="divide-y border-y">
          {site.work.map((job) => (
            <li
              key={job.company}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span>
                <ExternalLink href={job.href}>{job.company}</ExternalLink>
                <span className="text-muted-foreground"> — {job.title}</span>
              </span>
              <span className="text-sm text-muted-foreground tabular-nums">{job.period}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Projects" index={4}>
        <ul className="divide-y border-y">
          {site.projects.map((project) => (
            <li key={project.name} className="py-6">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-heading text-2xl font-medium">{project.name}</h3>
                <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                  {project.period}
                </span>
              </div>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm">
                {project.links.map((link) => (
                  <ExternalLink key={link.href} href={link.href}>
                    {link.label}
                  </ExternalLink>
                ))}
                <span className="text-muted-foreground">{project.stack.join(" · ")}</span>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {posts.length > 0 ? (
        <Section label="Writing" index={5}>
          <PostList posts={posts} />
          <Link
            to="/blog"
            className="mt-4 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            All posts →
          </Link>
        </Section>
      ) : null}

      <Section label="Contact" index={6}>
        <a
          href={`mailto:${site.email}`}
          className="font-heading text-4xl font-medium underline decoration-border decoration-1 underline-offset-8 transition-colors hover:decoration-foreground sm:text-5xl"
        >
          {site.email}
        </a>
        {site.resume ? (
          <p className="mt-6 text-sm">
            <a
              href={site.resume}
              download="Sooraj_Gupta_Resume_2027.pdf"
              className="inline-flex items-center gap-2 underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
            >
              <Download className="size-3.5 text-muted-foreground" aria-hidden />
              Download resume
            </a>
          </p>
        ) : null}
      </Section>
    </main>
  );
}
