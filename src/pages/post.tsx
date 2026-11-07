import { data, Link, useLoaderData } from "react-router";
import type { Route } from "./+types/post";
import { Prose } from "@/components/prose";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/meta";
import { getPost, getPosts } from "@/lib/posts.server";

export async function loader({ params }: Route.LoaderArgs) {
  const includeDrafts = import.meta.env.DEV;
  const post = await getPost(params.slug, { includeDrafts });
  if (!post) throw data(null, { status: 404, statusText: "Not Found" });
  const posts = await getPosts({ includeDrafts });
  const position = posts.findIndex((other) => other.slug === params.slug);
  return { post, newer: posts[position - 1], older: posts[position + 1] };
}

export const meta = ({ loaderData: loaded }: Route.MetaArgs) => {
  if (!loaded) return [{ title: "Not found" }];
  const { meta: post } = loaded.post;
  return [
    ...pageMeta({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
    }),
    { property: "article:published_time", content: post.date },
  ];
};

export default function Post() {
  const { post, newer, older } = useLoaderData<typeof loader>();
  const { meta, html, toc } = post;

  return (
    <main className="mx-auto max-w-5xl px-6 pt-16">
      <article className="grid gap-12 lg:grid-cols-[1fr_12rem]">
        <div className="min-w-0 lg:max-w-2xl">
          <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">
            ← All posts
          </Link>
          <h1 className="rise mt-8 font-heading text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl">
            {meta.title}
          </h1>
          {meta.description ? (
            <p className="rise mt-5 text-lg leading-relaxed text-muted-foreground">
              {meta.description}
            </p>
          ) : null}
          <div className="rise mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-b pb-8 text-sm text-muted-foreground">
            <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            <span aria-hidden>·</span>
            <span>{meta.readingMinutes} min read</span>
            {meta.updated ? (
              <>
                <span aria-hidden>·</span>
                <span>Updated {formatDate(meta.updated)}</span>
              </>
            ) : null}
            {meta.draft ? <Badge variant="outline">Draft</Badge> : null}
            {meta.tags.map((tag) => (
              <Badge key={tag} variant="secondary" render={<Link to={`/blog/tags/${tag}`} />}>
                {tag}
              </Badge>
            ))}
          </div>
          <Prose html={html} className="mt-10" />
          {newer || older ? (
            <nav className="mt-16 grid gap-6 border-t pt-6 sm:grid-cols-2">
              {older ? (
                <Link to={`/blog/${older.slug}`} className="group">
                  <span className="eyebrow">Older</span>
                  <span className="mt-1 block font-heading text-xl group-hover:underline">
                    {older.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {newer ? (
                <Link to={`/blog/${newer.slug}`} className="group sm:text-right">
                  <span className="eyebrow">Newer</span>
                  <span className="mt-1 block font-heading text-xl group-hover:underline">
                    {newer.title}
                  </span>
                </Link>
              ) : null}
            </nav>
          ) : null}
        </div>
        {toc.length > 1 ? (
          <aside className="hidden lg:block">
            <nav className="sticky top-24 text-sm">
              <p className="eyebrow mb-3">On this page</p>
              <ul className="space-y-2">
                {toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? "pl-3" : undefined}>
                    <a
                      href={`#${item.id}`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        ) : null}
      </article>
    </main>
  );
}
