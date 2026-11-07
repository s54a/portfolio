import { Link, useLoaderData } from "react-router";
import type { Route } from "./+types/tag";
import { PostList } from "@/components/post-list";
import { pageMeta } from "@/lib/meta";
import { getPosts } from "@/lib/posts.server";

export async function loader({ params }: Route.LoaderArgs) {
  const posts = await getPosts({ includeDrafts: import.meta.env.DEV });
  return { tag: params.tag, posts: posts.filter((post) => post.tags.includes(params.tag)) };
}

export const meta = ({ loaderData }: Route.MetaArgs) =>
  pageMeta({ title: `#${loaderData?.tag}`, path: `/blog/tags/${loaderData?.tag}` });

export default function Tag() {
  const { tag, posts } = useLoaderData<typeof loader>();

  return (
    <main className="mx-auto max-w-3xl px-6 pt-20">
      <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">
        ← All posts
      </Link>
      <h1 className="mt-6 mb-12 font-heading text-6xl font-medium tracking-tight">#{tag}</h1>
      <PostList posts={posts} />
    </main>
  );
}
