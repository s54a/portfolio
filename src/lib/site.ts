// All the site's content that isn't a blog post lives here. Edit freely.

export type Project = {
  name: string;
  period: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
  // Optional screenshot path inside public/, e.g. "/projects/raeeth.webp".
  // Leaving it omitted renders a clean text-only layout.
  image?: string;
};

export type WorkItem = {
  company: string;
  href: string;
  title: string;
  period: string;
  note?: string;
  projects: Project[];
};

export const site = {
  name: "Sooraj Gupta",
  role: "Full-stack engineer · TypeScript, React / Next.js, Node / Hono, PostgreSQL",
  description:
    "Full-stack engineer with 2 years of production experience shipping web and mobile products end-to-end across travel-tech, eCommerce, ed-tech, CRM, and community platforms.",
  url: "https://s54a.in",
  email: "dev@s54a.in",

  // Drop files in public/ and set these, e.g. "/sooraj.webp" and "/resume.pdf".
  photo: null as string | null,
  resume: "/Sooraj_Gupta_Resume_2027.pdf" as string | null,

  // Site token from Cloudflare dashboard → Analytics & Logs → Web Analytics.
  analyticsToken: "",

  bio: [
    "Full-stack engineer with 2 years of production experience shipping web and mobile products end-to-end across travel-tech, eCommerce, ed-tech, CRM, and community platforms.",
    "I work primarily in TypeScript (React, Next.js, Hono, Express) with PostgreSQL and MongoDB, deploying across Cloudflare (Workers, D1, R2, KV), AWS (EC2, S3, CloudFront), and Docker.",
    "Comfortable owning features from brief to production: database design, auth, payments, RBAC, data migrations, and app-store releases.",
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/s54a" },
    { label: "LinkedIn", href: "https://linkedin.com/in/s54a" },
    { label: "X", href: "https://x.com/s54a__" },
    { label: "YouTube", href: "https://dub.sh/youtube-s54a" },
  ],

  work: [
    {
      company: "Vimaksh Private Limited",
      href: "https://www.vimaksh.in",
      title: "Founding Engineer",
      period: "Aug 2026 – Nov 2026",
      projects: [
        {
          name: "Paryatech OS",
          period: "2026",
          summary:
            "Travel-agency CRM + ERP: built the Proposal module and Itinerary Builder (hotel search with provider fallback, costing and transport sync, policy presets, templates, region filtering) and the document intake and PaddleOCR preflight pipeline on private R2 across Booking and Query workflows.",
          stack: ["TypeScript", "Cloudflare Workers", "R2", "PaddleOCR"],
          links: [],
        },
        {
          name: "Atlas",
          period: "2026",
          summary:
            "Built a 3-Worker travel community core in under a week with DB-backed roles, separate admin and traveller sessions, SQL-composed visibility rules, revision-guarded batch edits, and React Router pre-rendering.",
          stack: ["Cloudflare Workers", "D1", "React Router", "TypeScript"],
          links: [{ label: "atlas.paryatech.in", href: "https://atlas.paryatech.in" }],
        },
        {
          name: "Paryatech Statics",
          period: "2026",
          summary:
            "Access-gated internal Worker RPC over 4 D1 databases, KV, and R2, merging GeoNames (1.16M-row index, importance-ranked search, guarded cutover), 34,821 Wikivoyage destinations, visa rules for 217 countries, and R2 photos.",
          stack: ["Cloudflare Workers RPC", "D1", "KV", "R2"],
          links: [{ label: "statics.paryatech.in", href: "https://statics.paryatech.in" }],
        },
        {
          name: "Shikharji Yatra",
          period: "2026",
          summary:
            "Pilgrimage travel app for ~250 travellers shipped across App Store, PWA, and Android APK with full WhatsApp OTP setup and bilingual (EN/HI) admin and traveller flows.",
          stack: ["React 19", "Expo", "Hono", "Drizzle", "D1", "Better Auth"],
          links: [],
        },
      ],
    },
    {
      company: "Business Culture",
      href: "https://www.businessculture.co.in",
      title: "Full Stack Engineer",
      period: "Dec 2024 – Jul 2026",
      note: "Also converted ~45k legacy non-Unicode (DevLys) records from Excel to MongoDB and delivered 12+ production websites independently.",
      projects: [
        {
          name: "Vaish Mahasammelan MP",
          period: "2025 – Present",
          summary:
            "Community membership platform with conditional multi-step forms (40+ fields), dynamic Razorpay payments, OTP login, paid matrimony and job board modules, automated email/SMS notifications, and an admin panel.",
          stack: ["React", "Vite", "Express", "MongoDB"],
          links: [{ label: "vaishmahasammelanmp.com", href: "https://vaishmahasammelanmp.com" }],
        },
        {
          name: "Real-estate CRM",
          period: "2024 – 25",
          summary:
            "Internal real-estate lead management CRMs with RBAC, inquiry CRUD, follow-up tracking, analytics dashboards, invoicing, admin user management, and Excel exports.",
          stack: ["React", "Express", "MongoDB", "Chart.js"],
          links: [{ label: "crm.s54a.in", href: "https://crm.s54a.in" }],
        },
        {
          name: "The Lokmangal",
          period: "2025",
          summary:
            "News publishing platform with a custom CMS, role-based access, server-rendered social previews, and a migration of 8,000+ legacy articles from MySQL to MongoDB.",
          stack: ["React", "Node.js", "MongoDB", "AWS EC2"],
          links: [{ label: "thelokmangal.com", href: "https://www.thelokmangal.com" }],
        },
      ],
    },
    {
      company: "Team Shiksha",
      href: "https://rsvp.kim",
      title: "Part-time Open Source Contributor",
      period: "Mar 2026 – Present",
      note: "Part of the open-source community behind rsvp.kim, an event management platform on a TypeScript monorepo (Next.js, Express, Prisma, MySQL).",
      projects: [],
    },
  ] satisfies WorkItem[],

  independentProjects: [
    {
      name: "OBGYN Prep",
      period: "2025 – 26",
      summary:
        "Ed-tech platform with course storefront, admin dashboard, and Expo/React Native iOS and Android apps served by a single backend, featuring Razorpay payments, OTP auth, presigned S3 uploads, screen-capture prevention, and multi-session management.",
      stack: ["React", "React Native", "Node.js", "MongoDB", "AWS S3"],
      links: [
        { label: "obgynprep.in", href: "https://obgynprep.in" },
        { label: "App Store", href: "https://apps.apple.com/in/app/obgyn-prep/id6754720569" },
      ],
    },
    {
      name: "Raeeth",
      period: "2026",
      summary:
        "Streetwear eCommerce monorepo with a custom WhatsApp integration for sending OTPs and bills, Google OAuth, product variants, cart/order flow, Razorpay payments, and an admin analytics panel.",
      stack: ["Next.js 16", "React 19", "Drizzle", "PostgreSQL", "Better Auth"],
      links: [{ label: "raeeth.in", href: "https://raeeth.in" }],
    },
  ] satisfies Project[],

  personalProjects: [
    {
      name: "treeloc",
      period: "2026",
      summary:
        "Fast Rust CLI that prints a project's file tree with right-aligned line counts, per-language LOC totals, smart code-only ignores, LLM token estimates, and CI size thresholds — distributed via install script, Cargo, npm/bunx, .deb, prebuilt binaries, and a VS Code / Cursor extension.",
      stack: ["Rust", "CLI", "VS Code Extension", "TypeScript"],
      links: [
        { label: "treeloc.s54a.in", href: "https://treeloc.s54a.in" },
        { label: "GitHub", href: "https://github.com/s54a/treeloc" },
      ],
    },
  ] satisfies Project[],
};
