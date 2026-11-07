import { getAllTags, getPublishedPosts } from "@/lib/posts.server";
import { site } from "@/lib/site";

export async function loader() {
  const posts = await getPublishedPosts();
  const tags = await getAllTags();
  const paths = [
    "/",
    "/blog",
    ...posts.map((post) => `/blog/${post.slug}`),
    ...tags.map((tag) => `/blog/tags/${tag}`),
  ];
  const urls = paths
    .map((path) => `<url><loc>${new URL(path, site.url).href}</loc></url>`)
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
