// All the site's content that isn't a blog post lives here. Edit freely.

export type ProjectImage = {
  label: string;
  src: string;
};

export type Project = {
  name: string;
  period: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
  // Single screenshot path inside public/, e.g. "/projects/raeeth.webp".
  image?: string;
  // Optional multi-image gallery (e.g. storefront + mobile app + admin).
  images?: ProjectImage[];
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

  // Site token from Cloudflare dashboard -> Analytics & Logs -> Web Analytics.
  analyticsToken: "",

  bio: [
    "Full-stack engineer with 2 years of production experience shipping web and mobile products end-to-end across travel-tech, eCommerce, ed-tech, CRM, and community platforms.",
    "I work primarily in TypeScript (React, Next.js, Hono, Express) with PostgreSQL and MongoDB, deploying across Cloudflare (Workers, D1, R2, KV), AWS (EC2, S3, CloudFront), and Docker.",
    "Comfortable owning features from brief to production: database design, auth, payments, RBAC, data migrations, and app-store releases.",
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/s54a" },
    { label: "LinkedIn", href: "https://linkedin.com/in/s54a" },
    { label: "X", href: "https://x.com/s54adev" },
    { label: "YouTube", href: "https://dub.sh/youtube-s54a" },
  ],

  work: [
    {
      company: "Vimaksh Private Limited",
      href: "https://www.vimaksh.in",
      title: "Founding Engineer",
      period: "Aug 2026 - Nov 2026",
      projects: [
        {
          name: "Paryatech OS",
          period: "2026",
          summary:
            "Travel-agency CRM + ERP: built the Proposal module and Itinerary Builder (hotel search with provider fallback, costing and transport sync, policy presets, templates, region filtering) and the document intake and PaddleOCR preflight pipeline on private R2 across Booking and Query workflows. Also contributed security audits and Dokploy/GHCR preview fixes.",
          stack: ["TypeScript", "Cloudflare Workers", "R2", "PaddleOCR"],
          links: [{ label: "paryatech.in", href: "https://www.paryatech.in/" }],
          image: "/projects/paryatech.webp",
        },
        {
          name: "Atlas",
          period: "2026",
          summary:
            "Built a 3-Worker travel community core in under a week with DB-backed roles, separate admin and traveller sessions, SQL-composed visibility rules, revision-guarded batch edits, and React Router pre-rendering.",
          stack: ["Cloudflare Workers", "D1", "React Router", "TypeScript"],
          links: [{ label: "atlas.paryatech.in", href: "https://atlas.paryatech.in" }],
          image: "/projects/atlas.webp",
        },
        {
          name: "Shikharji Yatra",
          period: "2026",
          summary:
            "Pilgrimage travel app for ~250 travellers shipped across App Store, PWA, and Android APK with full WhatsApp OTP setup and bilingual (EN/HI) admin and traveller flows.",
          stack: ["React 19", "Expo", "Hono", "Drizzle", "D1", "Better Auth"],
          links: [
            {
              label: "App Store",
              href: "https://apps.apple.com/in/app/mnm-shikharji-yatra-app/id6845374537",
            },
            { label: "PWA", href: "https://shikharji-yatra.vimaksh.in/login" },
            { label: "Android APK", href: "https://shikharji-yatra.vimaksh.in/download" },
          ],
          image: "/projects/shikharji.webp",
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
          name: "Payment Gateway Prototype",
          period: "2026",
          summary:
            "Unified GatewayAdapter over Razorpay, Cashfree, and PhonePe with per-secret AES-256-GCM envelope encryption, webhook signature verification with payment re-fetch, idempotent refunds and payouts, and maker-checker OTP approvals behind Cloudflare Access.",
          stack: ["TypeScript", "Razorpay", "Cashfree", "PhonePe", "AES-256-GCM"],
          links: [],
        },
        {
          name: "Local OCR Service",
          period: "2026",
          summary:
            "FastAPI and PaddleOCR (PP-OCRv6) service with Docker (CPU/GPU), React inspection UI, and checksum parsers for Aadhaar (Verhoeff), PAN, and passport TD3 MRZ (17 pytest tests runnable without model weights).",
          stack: ["Python", "FastAPI", "PaddleOCR", "Docker", "React"],
          links: [],
          image: "/projects/ocr-service.webp",
        },
      ],
    },
    {
      company: "Business Culture",
      href: "https://www.businessculture.co.in",
      title: "Full Stack Engineer",
      period: "Dec 2024 - Jul 2026",
      note: "Also converted ~45k non-Unicode (DevLys) records from Excel to MongoDB and shipped 12+ static and lead-gen sites including Century Group, Krishnashray Senior Living, HCET, Oswal Udyog, Business Culture, Ispire Salon, and Hyundai dealerships (ASM, CI, Harsh, Kasliwal).",
      projects: [
        {
          name: "Vaish Mahasammelan MP",
          period: "2025 - Present",
          summary:
            "Community membership platform with conditional multi-step forms (40+ fields), dynamic Razorpay payments, OTP login, paid matrimony and job board modules, automated email/SMS notifications, and an admin panel.",
          stack: ["React", "Vite", "Express", "MongoDB"],
          links: [{ label: "vaishmahasammelanmp.com", href: "https://vaishmahasammelanmp.com" }],
          image: "/projects/vms.webp",
        },
        {
          name: "CRM Systems",
          period: "2024 - 25",
          summary:
            "Internal real-estate lead management CRMs (Century Group, Krishnashray, Business Culture) with RBAC, inquiry CRUD, follow-up tracking, analytics dashboards, Excel exports, and user management.",
          stack: ["React", "Express", "MongoDB", "Chart.js"],
          links: [{ label: "crm.s54a.in", href: "https://crm.s54a.in" }],
          image: "/projects/crm.webp",
        },
        {
          name: "Billing & Invoicing",
          period: "2025",
          summary:
            "Internal billing and invoicing tool with client records, itemized GST invoices, status tracking, and printable exports used alongside the agency CRM.",
          stack: ["React", "Node.js", "MongoDB"],
          links: [],
        },
      ],
    },
    {
      company: "Team Shiksha",
      href: "https://rsvp.kim",
      title: "Part-time Open Source Contributor",
      period: "Mar 2026 - Present",
      note: "Part of the open-source community behind rsvp.kim, an event management platform on a TypeScript monorepo (Next.js, Express, Prisma, MySQL).",
      projects: [],
    },
  ] satisfies WorkItem[],

  independentProjects: [
    {
      name: "OBGYN Prep",
      period: "2025 - 26",
      summary:
        "Full ed-tech ecosystem built on a single backend: course storefront, admin dashboard, and Expo/React Native iOS and Android apps featuring Razorpay payments, OTP auth, presigned S3 uploads, screen-capture prevention, and multi-session management.",
      stack: ["React", "React Native", "Expo", "Node.js", "MongoDB", "AWS S3"],
      links: [
        { label: "obgynprep.in", href: "https://obgynprep.in" },
        { label: "App Store", href: "https://apps.apple.com/in/app/obgyn-prep/id6754720569" },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.shradhasoni.obgynprep",
        },
      ],
      images: [
        { label: "Storefront", src: "/projects/obgynprep.webp" },
        { label: "iOS App", src: "/projects/obgynprep-app.webp" },
        { label: "Android App (Google Play)", src: "/projects/obgynprep-android.webp" },
        { label: "Admin", src: "/projects/obgynprep-admin.webp" },
      ],
    },
    {
      name: "Raeeth",
      period: "2026",
      summary:
        "Streetwear eCommerce monorepo with a custom WhatsApp integration for sending OTPs and bills, Google OAuth, product variants, cart/order flow, Razorpay payments, and an admin analytics panel.",
      stack: ["Next.js 16", "React 19", "Drizzle", "PostgreSQL", "Better Auth"],
      links: [{ label: "raeeth.in", href: "https://raeeth.in" }],
      images: [
        { label: "Storefront", src: "/projects/raeeth.webp" },
        { label: "Admin", src: "/projects/raeeth-admin.webp" },
      ],
    },
    {
      name: "Atelier by Anami",
      period: "2026",
      summary:
        "Multi-app monorepo for a curated decor and lighting brand in Jabalpur covering storefront, admin panel, client questionnaire, and showroom scheduler.",
      stack: ["Next.js", "React", "TypeScript", "Turborepo"],
      links: [{ label: "staging.atelierbyanami.com", href: "https://staging.atelierbyanami.com" }],
      images: [
        { label: "Storefront", src: "/projects/atelier.webp" },
        { label: "Admin", src: "/projects/atelier-admin.webp" },
      ],
    },
    {
      name: "The Lokmangal",
      period: "2025",
      summary:
        "News publishing platform with a custom CMS, role-based access, server-rendered meta tags for WhatsApp/social previews, and a migration of 8,000+ legacy articles from MySQL to MongoDB.",
      stack: ["React", "Node.js", "MongoDB", "AWS EC2"],
      links: [{ label: "thelokmangal.com", href: "https://www.thelokmangal.com" }],
      image: "/projects/lokmangal.webp",
    },
    {
      name: "Kartavya Fireworks",
      period: "2026",
      summary:
        "Multi-app storefront and admin setup with custom sub-apps (storefront, admin, lakshay, vasu) built for seasonal fireworks retail operations.",
      stack: ["React", "TypeScript", "Turborepo"],
      links: [
        { label: "kartavyafireworks.netlify.app", href: "https://kartavyafireworks.netlify.app" },
      ],
      image: "/projects/kartavya.webp",
    },
    {
      name: "Cinematic Akash",
      period: "2025",
      summary:
        "Next.js SSG portfolio with an SSR-powered CMS, TOTP-secured admin login, Cloudinary presigned uploads, editable video and image content, and one-click redeploys for static public pages.",
      stack: ["Next.js", "TypeScript", "Cloudinary", "TOTP Auth"],
      links: [{ label: "cinematicakash.in", href: "https://cinematicakash.in" }],
      image: "/projects/akash.webp",
    },
    {
      name: "Sahil Jaiswal Portfolio",
      period: "2025",
      summary:
        "Personal portfolio site built for a cinematographer, video editor, and content creator with cinematic presentation and booking flow.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      links: [{ label: "sahiljaiswal.com", href: "https://www.sahiljaiswal.com" }],
      image: "/projects/sahil-portfolio.webp",
    },
    {
      name: "Jyamiti Design Studio",
      period: "2025",
      summary:
        "Architecture and design studio website in Jabalpur built with React Router and deployed on Cloudflare.",
      stack: ["React Router", "TypeScript", "Tailwind CSS", "Cloudflare"],
      links: [
        {
          label: "jyamiti-design-studio.s54a.workers.dev",
          href: "https://jyamiti-design-studio.s54a.workers.dev/",
        },
      ],
      image: "/projects/jyamiti.webp",
    },
    {
      name: "Anshuman Gupta Portfolio",
      period: "2025",
      summary:
        "Portfolio website for an architectural designer and civil engineer deployed on Cloudflare Workers.",
      stack: ["React", "TypeScript", "Tailwind CSS", "Cloudflare"],
      links: [
        {
          label: "anshuman-gupta.s54a.workers.dev",
          href: "https://anshuman-gupta.s54a.workers.dev/",
        },
      ],
      image: "/projects/anshuman.webp",
    },
  ] satisfies Project[],

  personalProjects: [
    {
      name: "treeloc",
      period: "Dec 2026",
      summary:
        "Fast directory tree and line-of-code auditor in Rust with smart code-only defaults, LLM token estimates, and CI size thresholds. Distributed via install script, Cargo, npm/bunx, .deb, prebuilt binaries, and a VS Code / Cursor extension.",
      stack: ["Rust", "CLI", "VS Code Extension", "TypeScript"],
      links: [
        { label: "treeloc.s54a.in", href: "https://treeloc.s54a.in" },
        { label: "GitHub", href: "https://github.com/s54a/treeloc" },
      ],
      image: "/projects/treeloc.webp",
    },
    {
      name: "tab-cleaner-extension",
      period: "Dec 2026",
      summary:
        "Cross-browser extension that closes distracting tabs on wildcard/regex rules and archives them for session, website, or multi-select restore.",
      stack: ["TypeScript", "WebExtensions", "Bun"],
      links: [{ label: "GitHub", href: "https://github.com/s54a/tab-cleaner-extension" }],
      image: "/projects/tab-cleaner.webp",
    },
    {
      name: "shikaku-solver",
      period: "Dec 2026",
      summary:
        "Browser-based Shikaku puzzle player and solver with offline tesseract.js OCR screenshot import, built with React, React Router, TypeScript, Tailwind CSS, and Cloudflare.",
      stack: ["React", "React Router", "tesseract.js", "TypeScript", "Cloudflare"],
      links: [{ label: "GitHub", href: "https://github.com/s54a/shikaku-solver" }],
      image: "/projects/shikaku.webp",
    },
    {
      name: "MultiSearch",
      period: "Aug 2022",
      summary:
        "Fast local-first launcher to search across 106+ search engines, sites, AI tools, and apps from a single bar with keyboard shortcuts.",
      stack: ["TypeScript", "React", "Shortcuts"],
      links: [
        { label: "multisearch.s54a.in", href: "https://multisearch.s54a.in" },
        { label: "GitHub", href: "https://github.com/s54a/MultiSearch" },
      ],
      image: "/projects/multisearch.webp",
    },
    {
      name: "image-compression-playground",
      period: "Oct 2026",
      summary:
        "Browser-based image compression tool with side-by-side comparison, quality/size targets, and automatic WebP fallback.",
      stack: ["TypeScript", "Vite", "Bun"],
      links: [{ label: "GitHub", href: "https://github.com/s54a/image-compression-playground" }],
      image: "/projects/image-compression.webp",
    },
    {
      name: "bullmq-backend-project",
      period: "Jul 2026",
      summary:
        "Rate-limited multi-tenant AI API gateway with BullMQ queues, Redis, Opossum circuit breaker, PostgreSQL/Drizzle, k6 load tests, and a React 19 dashboard.",
      stack: ["TypeScript", "BullMQ", "Redis", "PostgreSQL", "Drizzle", "React 19"],
      links: [{ label: "GitHub", href: "https://github.com/s54a/bullmq-backend-project" }],
    },
    {
      name: "Global Time Converter",
      period: "May 2024",
      summary:
        "24-hour world time and market overlap tool covering 48 cities and exchanges with DST adjustment, workday windows, live open/closed indicators, search, and custom places.",
      stack: ["TypeScript", "React"],
      links: [],
      image: "/projects/remote-time.webp",
    },
  ] satisfies Project[],

  npmPackages: [
    {
      name: "@s54a/init",
      period: "Mar 2024",
      summary: "CLI scaffolding utility published on npm.",
      href: "https://www.npmjs.com/package/@s54a/init",
    },
    {
      name: "@s54a/cliclock",
      period: "Apr 2024",
      summary: "Terminal clock CLI written in TypeScript.",
      href: "https://www.npmjs.com/package/@s54a/cliclock",
    },
    {
      name: "playsoundwithvlc",
      period: "Apr 2024",
      summary: "Lightweight wrapper to play audio alerts through VLC.",
      href: "https://www.npmjs.com/package/playsoundwithvlc",
    },
    {
      name: "plugunplugreminder",
      period: "May 2024",
      summary: "Laptop charger plug/unplug battery reminder CLI.",
      href: "https://www.npmjs.com/package/plugunplugreminder",
    },
  ],
};
