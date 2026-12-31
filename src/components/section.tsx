import { motion } from "motion/react";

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
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.05, 0.15),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="grid gap-5 pt-20 md:grid-cols-[10rem_1fr] md:gap-8"
    >
      <h2 className="eyebrow md:pt-1.5">{label}</h2>
      <div>{children}</div>
    </motion.section>
  );
}
