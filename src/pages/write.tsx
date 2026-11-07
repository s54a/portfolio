import {
  Bold,
  Code,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListChecks,
  Plus,
  Quote,
  Table,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Prose } from "@/components/prose";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { PostMeta } from "@/lib/posts.server";

type Draft = {
  slug: string | null;
  title: string;
  description: string;
  date: string;
  tags: string;
  isDraft: boolean;
  body: string;
};

type Wrap = { before: string; after?: string; placeholder?: string };

const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const blank = (): Draft => ({
  slug: null,
  title: "",
  description: "",
  date: today(),
  tags: "",
  isDraft: true,
  body: "",
});
const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/__writer${path}`, {
    ...init,
    headers: { "x-writer": "1", ...init?.headers },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error ?? "Request failed");
  return json as T;
}

const tools: { label: string; icon: typeof Bold; wrap: Wrap }[] = [
  { label: "Bold (Ctrl+B)", icon: Bold, wrap: { before: "**", after: "**", placeholder: "bold" } },
  {
    label: "Italic (Ctrl+I)",
    icon: Italic,
    wrap: { before: "*", after: "*", placeholder: "italic" },
  },
  { label: "Heading", icon: Heading2, wrap: { before: "\n## ", placeholder: "Heading" } },
  { label: "Subheading", icon: Heading3, wrap: { before: "\n### ", placeholder: "Subheading" } },
  {
    label: "Link (Ctrl+K)",
    icon: Link2,
    wrap: { before: "[", after: "](https://)", placeholder: "text" },
  },
  { label: "Quote", icon: Quote, wrap: { before: "\n> ", placeholder: "Quote" } },
  { label: "List", icon: List, wrap: { before: "\n- ", placeholder: "Item" } },
  { label: "Task list", icon: ListChecks, wrap: { before: "\n- [ ] ", placeholder: "Task" } },
  {
    label: "Code block",
    icon: Code,
    wrap: { before: "\n```ts\n", after: "\n```\n", placeholder: "code" },
  },
  {
    label: "Table",
    icon: Table,
    wrap: {
      before: "\n| Column | Column |\n| --- | --- |\n| ",
      after: " | Cell |\n",
      placeholder: "Cell",
    },
  },
];

export default function Write() {
  const [posts, setPosts] = useState<PostMeta[]>([]);
  const [draft, setDraft] = useState<Draft>(blank);
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState("");
  const [showPreview, setShowPreview] = useState(true);
  const dirty = useRef(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  async function refreshPosts() {
    setPosts(await api<PostMeta[]>("/posts"));
  }

  useEffect(() => {
    void refreshPosts();
  }, []);

  async function save(current: Draft) {
    if (!current.title.trim()) return setStatus("Add a title to save");
    const slug = current.slug ?? slugify(current.title);
    if (!slug) return setStatus("Title needs letters or numbers");
    const data: Record<string, unknown> = {
      title: current.title,
      description: current.description,
      date: current.date,
      tags: current.tags
        .split(",")
        .map((tag) => slugify(tag))
        .filter(Boolean),
      draft: current.isDraft,
    };
    try {
      await api("/post", {
        method: "PUT",
        body: JSON.stringify({ slug, data, body: current.body, create: !current.slug }),
      });
      dirty.current = false;
      if (!current.slug) setDraft((latest) => ({ ...latest, slug }));
      setStatus(`Saved ${new Date().toLocaleTimeString()}`);
      void refreshPosts();
    } catch (error) {
      setStatus((error as Error).message);
    }
  }

  // Autosave a moment after typing stops, and keep the preview in step.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (dirty.current) void save(draft);
    }, 1000);
    return () => clearTimeout(timer);
  }, [draft]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      const { html } = await api<{ html: string }>("/preview", {
        method: "POST",
        body: JSON.stringify({ body: draft.body }),
      });
      setPreview(html);
    }, 250);
    return () => clearTimeout(timer);
  }, [draft.body]);

  function update(patch: Partial<Draft>) {
    dirty.current = true;
    setDraft((current) => ({ ...current, ...patch }));
  }

  async function open(slug: string) {
    if (dirty.current) await save(draft);
    const { data, body } = await api<{ data: Record<string, unknown>; body: string }>(
      `/post?slug=${slug}`,
    );
    const date = data.date ? String(data.date).slice(0, 10) : today();
    dirty.current = false;
    setStatus("");
    setDraft({
      slug,
      title: String(data.title ?? ""),
      description: String(data.description ?? ""),
      date,
      tags: Array.isArray(data.tags) ? data.tags.join(", ") : "",
      isDraft: data.draft === true,
      body,
    });
  }

  async function startNew() {
    if (dirty.current) await save(draft);
    dirty.current = false;
    setStatus("");
    setDraft(blank());
  }

  function insert({ before, after = "", placeholder = "" }: Wrap) {
    const el = textarea.current;
    if (!el) return;
    const { selectionStart: start, selectionEnd: end, value } = el;
    const selected = value.slice(start, end) || placeholder;
    update({ body: value.slice(0, start) + before + selected + after + value.slice(end) });
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }

  async function uploadImages(files: Iterable<File>) {
    for (const file of files) {
      if (!file.type.startsWith("image/")) continue;
      setStatus(`Uploading ${file.name}…`);
      try {
        const { url } = await api<{ url: string }>(
          `/upload?name=${encodeURIComponent(file.name)}`,
          { method: "POST", body: file },
        );
        insert({ before: `![`, after: `](${url})\n`, placeholder: "Describe the image" });
        setStatus("Image added");
      } catch (error) {
        setStatus((error as Error).message);
      }
    }
  }

  function handleKeys(event: React.KeyboardEvent) {
    if (!(event.ctrlKey || event.metaKey)) return;
    const shortcuts: Record<string, () => void> = {
      s: () => void save(draft),
      b: () => insert(tools[0].wrap),
      i: () => insert(tools[1].wrap),
      k: () => insert(tools[4].wrap),
    };
    const action = shortcuts[event.key.toLowerCase()];
    if (action) {
      event.preventDefault();
      action();
    }
  }

  const words = draft.body.trim() ? draft.body.trim().split(/\s+/).length : 0;

  return (
    <main className="mx-auto grid max-w-[100rem] gap-6 px-6 pt-4 lg:grid-cols-[14rem_1fr]">
      <aside className="space-y-3">
        <Button variant="outline" className="w-full" onClick={startNew}>
          <Plus /> New post
        </Button>
        <ul className="space-y-1 text-sm">
          {posts.map((post) => (
            <li key={post.slug}>
              <button
                type="button"
                onClick={() => open(post.slug)}
                className={cn(
                  "w-full rounded-md px-2 py-1.5 text-left hover:bg-accent",
                  draft.slug === post.slug && "bg-accent",
                )}
              >
                <span className="line-clamp-2">{post.title}</span>
                <span className="text-xs text-muted-foreground">
                  {post.draft ? "Draft" : "Published"} · {post.date}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="min-w-0" onKeyDown={handleKeys}>
        <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
          <Input
            aria-label="Title"
            placeholder="Title"
            value={draft.title}
            onChange={(event) => update({ title: event.target.value })}
            className="h-auto font-heading text-2xl! font-medium"
          />
          <Input
            aria-label="Date"
            type="date"
            value={draft.date}
            onChange={(event) => update({ date: event.target.value })}
          />
          <Input
            aria-label="Description"
            placeholder="One-line description, shown in lists and social previews"
            value={draft.description}
            onChange={(event) => update({ description: event.target.value })}
          />
          <Input
            aria-label="Tags"
            placeholder="Tags, with commas"
            value={draft.tags}
            onChange={(event) => update({ tags: event.target.value })}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1 border-y py-1.5">
          {tools.map((tool) => (
            <Button
              key={tool.label}
              variant="ghost"
              size="icon"
              title={tool.label}
              aria-label={tool.label}
              onClick={() => insert(tool.wrap)}
            >
              <tool.icon />
            </Button>
          ))}
          <Button
            variant="ghost"
            size="icon"
            title="Add image (or paste / drop one)"
            aria-label="Add image"
            onClick={() => fileInput.current?.click()}
          >
            <ImagePlus />
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => {
              void uploadImages(event.target.files ?? []);
              event.target.value = "";
            }}
          />
          <Button
            variant="ghost"
            size="icon"
            title="Toggle preview"
            aria-label="Toggle preview"
            onClick={() => setShowPreview((shown) => !shown)}
          >
            <Eye />
          </Button>
          <div className="ml-auto flex items-center gap-4 text-xs text-muted-foreground">
            <span>{words} words</span>
            <span aria-live="polite">{status}</span>
            <Label className="cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={draft.isDraft}
                onChange={(event) => update({ isDraft: event.target.checked })}
              />
              Draft
            </Label>
            {draft.slug ? (
              <a
                href={`/blog/${draft.slug}`}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Open post
              </a>
            ) : null}
          </div>
        </div>

        <div className={cn("mt-3 grid gap-6", showPreview && "lg:grid-cols-2")}>
          <Textarea
            ref={textarea}
            aria-label="Post body in Markdown"
            placeholder="Write in Markdown. Paste or drop images here."
            value={draft.body}
            onChange={(event) => update({ body: event.target.value })}
            onPaste={(event) => {
              if (event.clipboardData.files.length > 0) {
                event.preventDefault();
                void uploadImages(event.clipboardData.files);
              }
            }}
            onDrop={(event) => {
              if (event.dataTransfer.files.length > 0) {
                event.preventDefault();
                void uploadImages(event.dataTransfer.files);
              }
            }}
            className="field-sizing-fixed h-[calc(100svh-17rem)] min-h-96 resize-none font-mono text-sm leading-relaxed"
          />
          {showPreview ? (
            <div className="h-[calc(100svh-17rem)] min-h-96 overflow-y-auto rounded-md border p-6">
              <Prose html={preview} />
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
