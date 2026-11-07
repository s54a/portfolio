import { useLoaderData } from "react-router";
import { PostList } from "@/components/post-list";
import { pageMeta } from "@/lib/meta";
import { getPosts } from "@/lib/posts.server";

export const meta = () =>
  pageMeta({
    title: "Blog",
    description: "Sooraj Gupta on software development, life, and more.",
    path: "/blog",
  });

export async function loader() {
  return { posts: await getPosts({ includeDrafts: import.meta.env.DEV }) };
}

export default function Blog() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <main className="mx-auto max-w-3xl px-6 pt-20">
      <h1 className="rise font-heading text-6xl font-medium tracking-tight">Blog</h1>
      <p className="rise mt-4 mb-12 text-muted-foreground">
        My thoughts on software development, life, and more.
      </p>
      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <p className="border-y py-10 text-muted-foreground">No posts yet.</p>
      )}
    </main>
  );
}
