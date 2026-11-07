import type { Config } from "@react-router/dev/config";
import { getAllTags, getPublishedPosts } from "./src/lib/posts.server";

// Fully static: every page, feed and post is rendered to a file at build time.
export default {
  appDirectory: "src",
  ssr: false,
  async prerender() {
    const posts = await getPublishedPosts();
    const tags = await getAllTags();
    return [
      "/",
      "/blog",
      "/404",
      "/rss.xml",
      "/sitemap.xml",
      ...posts.map((post) => `/blog/${post.slug}`),
      ...tags.map((tag) => `/blog/tags/${tag}`),
    ];
  },
} satisfies Config;
