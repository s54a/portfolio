import { site } from "./site";

export function pageMeta({
  title,
  description = site.description,
  path = "/",
  type = "website",
}: {
  title?: string;
  description?: string;
  path?: string;
  type?: "website" | "article";
}) {
  const fullTitle = title ? `${title} · ${site.name}` : site.name;
  const url = new URL(path, site.url).href;
  const image = new URL("/og.png", site.url).href;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: site.name },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: image },
    { name: "twitter:site", content: "@s54adev" },
  ];
}
