// All the site's content that isn't a blog post lives here. Edit freely.

export type Project = {
  name: string;
  period: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const site = {
  name: "Sooraj Gupta",
  role: "Full-stack engineer · Founding engineer at Vimaksh",
  description:
    "Full-stack engineer and founding engineer at Vimaksh, focused on multi-tenant SaaS and Cloudflare-based infrastructure.",
  url: "https://s54a.in",
  email: "hi@s54a.in",

  // Drop files in public/ and set these, e.g. "/sooraj.webp" and "/resume.pdf".
  photo: null as string | null,
  resume: null as string | null,

  // Site token from Cloudflare dashboard → Analytics & Logs → Web Analytics.
  analyticsToken: "",

  bio: [
    "I've built and shipped web applications and a mobile app for both iOS and Android.",
    "Right now, I'm focused on multi-tenant SaaS, Cloudflare-based infrastructure, and building software that's easy to understand and maintain.",
    "I work primarily with TypeScript, using tools like React, Next.js, Node.js, Bun, and PostgreSQL depending on the project.",
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/s54a" },
    { label: "LinkedIn", href: "https://dub.sh/linkedin-s54a" },
    { label: "X", href: "https://x.com/s54a__" },
    { label: "YouTube", href: "https://dub.sh/youtube-s54a" },
  ],

  work: [
    {
      company: "Vimaksh",
      href: "https://www.vimaksh.in",
      title: "Founding Engineer",
      period: "Aug 2026 – Present",
    },
    {
      company: "Business Culture",
      href: "https://www.businessculture.co.in",
      title: "Full Stack Engineer",
      period: "Dec 2024 – Jul 2026",
    },
  ],

  projects: [
    {
      name: "Raeeth",
      period: "2026",
      summary:
        "Streetwear eCommerce platform with product variants, order flow, admin analytics, Google, email and WhatsApp OTP login, and Razorpay payments.",
      stack: ["Next.js", "Turborepo", "Drizzle", "PostgreSQL"],
      links: [{ label: "raeeth.in", href: "https://raeeth.in" }],
    },
    {
      name: "OBGYN Prep",
      period: "2025 – 26",
      summary:
        "Ed-tech platform with separate admin and student apps, Razorpay payments, OTP authentication, presigned S3 uploads and course management.",
      stack: ["React", "Node.js", "MongoDB", "AWS S3"],
      links: [{ label: "obgynprep.store", href: "https://obgynprep.store" }],
    },
    {
      name: "OBGYN Prep mobile app",
      period: "2025 – 26",
      summary: "The companion React Native app for the OBGYN Prep platform, shipped to the stores.",
      stack: ["React Native", "TypeScript"],
      // Add the Play Store link here when it's ready.
      links: [
        { label: "App Store", href: "https://apps.apple.com/in/app/obgyn-prep/id6754720569" },
      ],
    },
    {
      name: "Cinematic Akash",
      period: "2025",
      summary:
        "Static portfolio with its own CMS: TOTP-secured admin login, editable video and image content, and one-click redeploys.",
      stack: ["Next.js", "Cloudinary"],
      links: [{ label: "cinematicakash.in", href: "https://cinematicakash.in" }],
    },
    {
      name: "The Lokmangal",
      period: "2025",
      summary:
        "News publishing platform with a custom CMS, role-based access, server-rendered social previews and a migration of 8,000+ legacy articles.",
      stack: ["React", "Node.js", "MongoDB", "AWS EC2"],
      links: [{ label: "thelokmangal.com", href: "https://www.thelokmangal.com" }],
    },
    {
      name: "Vaish Mahasammelan MP",
      period: "2025 – Present",
      summary:
        "Community management platform covering member registration, payments, admin dashboards, events, matrimony, a jobs marketplace and PVC card workflows.",
      stack: ["React", "Vite", "Express", "MongoDB"],
      links: [{ label: "vaishmahasammelanmp.com", href: "https://vaishmahasammelanmp.com" }],
    },
    {
      name: "Real-estate CRM",
      period: "2024 – 25",
      summary:
        "CRM used by Century Group, Krishnashray and Business Culture, with agent and admin dashboards, follow-up tracking, analytics, Excel reports and invoicing.",
      stack: ["React", "Express", "MongoDB", "Chart.js"],
      links: [{ label: "Live demo", href: "https://crm.s54a.in" }],
    },
  ] satisfies Project[],
};
