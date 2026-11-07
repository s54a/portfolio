import { index, route, type RouteConfig } from "@react-router/dev/routes";
import { getAllTags, getPublishedPosts } from "./lib/posts.server";

const isDev = process.env.NODE_ENV !== "production";

// Static builds reject a route with a loader and no pages, so these only exist once they have one.
const hasPosts = isDev || (await getPublishedPosts()).length > 0;
const hasTags = isDev || (await getAllTags()).length > 0;

export default [
  index("pages/home.tsx"),
  route("blog", "pages/blog.tsx"),
  ...(hasTags ? [route("blog/tags/:tag", "pages/tag.tsx")] : []),
  ...(hasPosts ? [route("blog/:slug", "pages/post.tsx")] : []),
  route("rss.xml", "pages/rss.ts"),
  route("sitemap.xml", "pages/sitemap.ts"),
  // The writing desk only exists on the local dev server.
  ...(isDev ? [route("write", "pages/write.tsx")] : []),
  route("*", "pages/not-found.tsx"),
] satisfies RouteConfig;
