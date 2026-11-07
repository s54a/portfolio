import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import { join } from "node:path";
import matter from "gray-matter";
import type { Plugin } from "vite";
import { renderMarkdown } from "../src/lib/markdown.server";
import { getPosts, POSTS_DIR } from "../src/lib/posts.server";

const UPLOADS_DIR = join(process.cwd(), "public/blog");
const SLUG = /^[a-z0-9-]+$/;

async function readBody(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks);
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

// Local-only API behind /write. Dev server only, so none of this ever ships.
export function writer(): Plugin {
  return {
    name: "blog-writer",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__writer", async (req, res) => {
        // A custom header forces a CORS preflight, which stops other sites posting here.
        if (req.headers["x-writer"] !== "1") return send(res, 403, { error: "Forbidden" });
        const url = new URL(req.url ?? "/", "http://localhost");
        const route = `${req.method} ${url.pathname}`;
        try {
          if (route === "GET /posts") {
            return send(res, 200, await getPosts({ includeDrafts: true }));
          }

          if (route === "GET /post") {
            const slug = url.searchParams.get("slug") ?? "";
            if (!SLUG.test(slug)) return send(res, 400, { error: "Invalid slug" });
            const source = await readFile(join(POSTS_DIR, `${slug}.md`), "utf8");
            const { data, content } = matter(source);
            return send(res, 200, { slug, data, body: content.trimStart() });
          }

          if (route === "PUT /post") {
            const { slug, data, body, create } = JSON.parse((await readBody(req)).toString());
            if (!SLUG.test(slug)) return send(res, 400, { error: "Invalid slug" });
            const path = join(POSTS_DIR, `${slug}.md`);
            if (create && (await stat(path).catch(() => null))) {
              return send(res, 409, { error: "A post with that name already exists" });
            }
            await writeFile(path, matter.stringify(`\n${body}`, data));
            return send(res, 200, { ok: true });
          }

          if (route === "POST /preview") {
            const { body } = JSON.parse((await readBody(req)).toString());
            return send(res, 200, await renderMarkdown(body));
          }

          if (route === "POST /upload") {
            const name = (url.searchParams.get("name") ?? "image")
              .toLowerCase()
              .replace(/[^a-z0-9.]+/g, "-")
              .replace(/^[-.]+/, "");
            if (!/\.(png|jpe?g|webp|gif|avif|svg)$/.test(name)) {
              return send(res, 400, { error: "Unsupported image type" });
            }
            const file = `${Date.now()}-${name}`;
            await mkdir(UPLOADS_DIR, { recursive: true });
            await writeFile(join(UPLOADS_DIR, file), await readBody(req));
            return send(res, 200, { url: `/blog/${file}` });
          }

          return send(res, 404, { error: "Not found" });
        } catch (error) {
          return send(res, 500, { error: String(error) });
        }
      });
    },
  };
}
