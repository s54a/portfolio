// Label in the margin, content beside it. Stacks on small screens.
export function Section({
  label,
  index = 0,
  children,
}: {
  label: string;
  index?: number;
  children: React.ReactNode;
}) {
  return (
    <section
      className="rise grid gap-5 pt-20 md:grid-cols-[10rem_1fr] md:gap-8"
      style={{ "--i": index } as React.CSSProperties}
    >
      <h2 className="eyebrow md:pt-1.5">{label}</h2>
      <div>{children}</div>
    </section>
  );
}
