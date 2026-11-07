import { Link } from "react-router";
import { formatDayMonth } from "@/lib/format";
import type { PostMeta } from "@/lib/posts.server";
import { Badge } from "@/components/ui/badge";

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="divide-y border-y">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            to={`/blog/${post.slug}`}
            className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-6"
          >
            <div>
              <h3 className="font-heading text-2xl font-medium decoration-1 underline-offset-4 group-hover:underline">
                {post.title}
                {post.draft ? (
                  <Badge variant="outline" className="ml-2 align-middle font-sans">
                    Draft
                  </Badge>
                ) : null}
              </h3>
              {post.description ? (
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              ) : null}
            </div>
            <time
              dateTime={post.date}
              className="text-sm text-muted-foreground tabular-nums sm:pt-1.5"
            >
              {formatDayMonth(post.date)} {post.date.slice(0, 4)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
