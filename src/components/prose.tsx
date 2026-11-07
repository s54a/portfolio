import { cn } from "@/lib/utils";

// Renders HTML built from this repo's own markdown files, at build time.
export function Prose({ html, className }: { html: string; className?: string }) {
  async function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-copy-code]");
    const code = button?.parentElement?.querySelector("code")?.textContent;
    if (!button || code == null) return;
    await navigator.clipboard.writeText(code);
    button.textContent = "Copied";
    setTimeout(() => (button.textContent = "Copy"), 1500);
  }

  return (
    <div
      className={cn("prose-post", className)}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
