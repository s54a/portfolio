import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { renderMarkdown } from "./markdown.server";

export const POSTS_DIR = join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
};

function toDate(value: unknown) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" ? value : undefined;
}

async function readPost(slug: string) {
  const source = await readFile(join(POSTS_DIR, `${slug}.md`), "utf8");
  const { data, content } = matter(source);
  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: toDate(data.date) ?? "1970-01-01",
    updated: toDate(data.updated),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
  };
  return { meta, content };
}

// Drafts only appear while running the dev server.
export async function getPosts({ includeDrafts = false } = {}) {
  const files = await readdir(POSTS_DIR);
  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".md"))
      .map(async (file) => (await readPost(file.slice(0, -3))).meta),
  );
  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPublishedPosts = () => getPosts();

export async function getAllTags() {
  const posts = await getPublishedPosts();
  return [...new Set(posts.flatMap((post) => post.tags))].sort();
}

export async function getPost(slug: string, { includeDrafts = false } = {}) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    const { meta, content } = await readPost(slug);
    if (meta.draft && !includeDrafts) return null;
    return { meta, ...(await renderMarkdown(content)) };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}
