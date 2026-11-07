import { Link } from "react-router";
import { pageMeta } from "@/lib/meta";

export const meta = () => [
  ...pageMeta({ title: "Not found" }),
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-heading text-6xl font-medium tracking-tight">Nothing rises here.</h1>
      <Link to="/" className="mt-8 inline-block text-muted-foreground hover:text-foreground">
        ← Back home
      </Link>
    </main>
  );
}
