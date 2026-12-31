import { useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { motion } from "motion/react";
import { Link, useLoaderData } from "react-router";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { pageMeta } from "@/lib/meta";
import { getPosts } from "@/lib/posts.server";
import { site, type Project } from "@/lib/site";

export const meta = () => pageMeta({});

export async function loader() {
  const posts = await getPosts({ includeDrafts: import.meta.env.DEV });
  return { posts: posts.slice(0, 3) };
}

const ease = [0.22, 1, 0.36, 1] as const;
const DEFAULT_VISIBLE = 4;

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

function ProjectRow({
  project,
  compact = false,
  delay = 0,
}: {
  project: Project;
  compact?: boolean;
  delay?: number;
}) {
  const hasGallery = Boolean(project.images && project.images.length > 0);
  const hasImage = Boolean(project.image);

  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay: Math.min(delay * 0.05, 0.2), ease }}
      className={compact ? "py-5" : "py-6"}
    >
      <div
        className={
          hasImage && !hasGallery
            ? "grid gap-5 sm:grid-cols-[1fr_14rem] sm:items-start sm:gap-8"
            : undefined
        }
      >
        <div>
          <div className="flex items-baseline justify-between gap-6">
            <h3
              className={
                compact
                  ? "font-heading text-xl font-medium"
                  : "font-heading text-2xl font-medium"
              }
            >
              {project.name}
            </h3>
            <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
              {project.period}
            </span>
          </div>
          <p className="mt-1.5 max-w-2xl leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm">
            {project.links.map((link) => (
              <ExternalLink key={link.href} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
            <span className="fira-ligatures text-xs text-muted-foreground">
              {project.stack.join(" · ")}
            </span>
          </div>
        </div>

        {hasImage && !hasGallery ? (
          <a
            href={project.image}
            target="_blank"
            rel="noreferrer"
            className="block overflow-hidden rounded-sm border bg-muted"
          >
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </a>
        ) : null}
      </div>

      {hasGallery && project.images ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {project.images.map((item) => (
            <figure key={item.src} className="space-y-1.5">
              <a
                href={item.src}
                target="_blank"
                rel="noreferrer"
                className="block overflow-hidden rounded-sm border bg-muted"
              >
                <img
                  src={item.src}
                  alt={`${project.name}: ${item.label}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </a>
              <figcaption className="fira-ligatures text-xs text-muted-foreground">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </motion.li>
  );
}

function ProjectList({
  projects,
  compact = false,
  bordered = true,
  limit = DEFAULT_VISIBLE,
}: {
  projects: Project[];
  compact?: boolean;
  bordered?: boolean;
  limit?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = projects.length > limit;
  const visible = expanded ? projects : projects.slice(0, limit);
  const remaining = projects.length - limit;

  return (
    <div>
      <ul
        className={
          bordered ? "divide-y border-y" : "mt-2 divide-y border-l pl-5"
        }
      >
        {visible.map((project, i) => (
          <ProjectRow key={project.name} project={project} compact={compact} delay={i} />
        ))}
      </ul>
      {hasMore ? (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-4 cursor-pointer text-sm text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
        >
          {expanded ? "Show less" : `Show ${remaining} more`}
        </button>
      ) : null}
    </div>
  );
}

export default function Home() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <main className="relative mx-auto max-w-5xl px-6">
      <motion.img
        src="/graphics/sun.webp"
        alt=""
        aria-hidden
        initial={{ opacity: 0, y: 48, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.15, ease }}
        className="pointer-events-none absolute -top-4 -right-16 -z-10 w-[15rem] mix-blend-multiply select-none min-[440px]:w-[17rem] sm:-top-16 sm:-right-24 sm:w-[28rem] lg:-right-40 lg:w-[36rem] dark:opacity-80 dark:mix-blend-screen dark:invert"
      />

      <header className="pt-20 sm:pt-32">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease }}
          className="font-heading text-6xl leading-[0.95] font-medium tracking-tight sm:text-8xl"
        >
          Sooraj
          <br />
          Gupta
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease }}
          className="mt-6 text-muted-foreground"
        >
          {site.role}
        </motion.p>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.28, ease }}
        className="mt-14 grid gap-8 md:grid-cols-[10rem_1fr]"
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
      </motion.div>

      <Section label="Work" index={0}>
        <div className="space-y-12">
          {site.work.map((job) => (
            <div key={job.company}>
              <div className="flex flex-col gap-1 border-b pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span>
                  <ExternalLink href={job.href}>
                    <span className="font-heading text-2xl font-medium">{job.company}</span>
                  </ExternalLink>
                  <span className="text-muted-foreground"> · {job.title}</span>
                </span>
                <span className="text-sm text-muted-foreground tabular-nums">{job.period}</span>
              </div>

              {job.note ? (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {job.note}
                </p>
              ) : null}

              {job.projects.length > 0 ? (
                <ProjectList projects={job.projects} compact bordered={false} />
              ) : null}
            </div>
          ))}
        </div>
      </Section>

      <Section label="Independent" index={1}>
        <ProjectList projects={site.independentProjects} />
      </Section>

      <Section label="Personal" index={2}>
        <ProjectList projects={site.personalProjects} />
      </Section>

      <Section label="npm" index={3}>
        <ul className="divide-y border-y">
          {site.npmPackages.map((pkg) => (
            <li
              key={pkg.name}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <ExternalLink href={pkg.href}>
                  <span className="fira-ligatures text-sm font-medium">{pkg.name}</span>
                </ExternalLink>
                <span className="ml-2 text-sm text-muted-foreground">{pkg.summary}</span>
              </div>
              <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                {pkg.period}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {posts.length > 0 ? (
        <Section label="Writing" index={4}>
          <PostList posts={posts} />
          <Link
            to="/blog"
            className="fira-ligatures mt-4 inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            All posts -&gt;
          </Link>
        </Section>
      ) : null}

      <Section label="Contact" index={5}>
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
