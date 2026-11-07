import rehypeShiki from "@shikijs/rehype";
import { rehypeGithubAlerts } from "rehype-github-alerts";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

export type TocItem = { id: string; text: string; level: 2 | 3 };

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function textOf(node: HastNode): string {
  return node.value ?? node.children?.map(textOf).join("") ?? "";
}

function walk(node: HastNode, visit: (node: HastNode) => void) {
  visit(node);
  node.children?.forEach((child) => walk(child, visit));
}

// Collects the table of contents and adds the small touches markdown can't express.
function rehypePostDetails(toc: TocItem[]) {
  return () => (tree: HastNode) => {
    walk(tree, (node) => {
      const isFootnoteLabel = node.properties?.id === "footnote-label";
      if ((node.tagName === "h2" || node.tagName === "h3") && !isFootnoteLabel) {
        toc.push({
          id: String(node.properties?.id),
          text: textOf(node),
          level: node.tagName === "h2" ? 2 : 3,
        });
      }
      if (node.tagName === "img") {
        node.properties = { ...node.properties, loading: "lazy", decoding: "async" };
      }
      if (node.tagName === "pre") {
        node.children?.push({
          type: "element",
          tagName: "button",
          properties: { type: "button", className: ["copy-code"], "data-copy-code": "" },
          children: [{ type: "text", value: "Copy" }],
        });
      }
    });
  };
}

export async function renderMarkdown(markdown: string) {
  const toc: TocItem[] = [];
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeGithubAlerts, {})
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypeShiki, {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
      fallbackLanguage: "text",
    })
    .use(rehypePostDetails(toc))
    .use(rehypeStringify)
    .process(markdown);
  return { html: String(file), toc };
}
