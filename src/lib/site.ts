export const UPWORK_URL = "https://www.upwork.com/freelancers/pushtiv2";
export const BRAND = "Growth with Pushti";

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#reviews", label: "Reviews" },
  { href: "#record", label: "Track record" },
  { href: "#how", label: "How I work" },
  { href: "#faq", label: "FAQ" },
];

export type ProjectVideo = { drive: string; label: string; slides: { k: string; t: string }[] };

export type ProjectImage = { src: string; alt: string };

/**
 * To show screenshots for a project, drop the files in public/projects/<slug>/
 * and list them in `images`. Projects without images stay as plain rows.
 */
export const PROJECTS: {
  n: string;
  title: string;
  text: string;
  tags: string;
  images?: ProjectImage[];
  video?: ProjectVideo;
}[] = [
  {
    n: "01", title: "AutoAce RIS", text: "Multi tenant voice AI recall intelligence for an automotive client.", tags: "Retell AI · Next.js 14 · Supabase",
    video: {
      drive: "1PRQhMpbOC1Ad5MaTF8E_PYZS7jIidIQP",
      label: "AutoAce walkthrough",
      slides: [
        { k: "Voice AI", t: "Scheduling platform for Retell voice agents" },
        { k: "Integrations", t: "One adapter pattern across Ford, Reynolds and Reynolds, Chevrolet, Toyota, Nissan and Honda APIs" },
        { k: "Dashboard", t: "Next.js and Supabase onboarding dashboard for dealers" },
      ],
    },
  },
  { n: "02", title: "AutoAce Scheduler", text: "Multi dealer appointment scheduling connected to the Reynolds and Reynolds DMS.", tags: "Integrations · Scheduling" },
  {
    n: "03", title: "SLAP Partner", text: "Multi role B2B coupon platform with four role dashboards, Thai and English support.", tags: "Next.js · Convex · TypeScript · Better Auth",
    images: [
      { src: "/projects/slap-partner/1.jpg", alt: "SLAP Partner first admin setup screen in dark theme" },
      { src: "/projects/slap-partner/2.jpg", alt: "SLAP Partner admin form to create vendor, cashier, recruiter and admin accounts" },
    ],
  },
  {
    n: "04", title: "Best 1 Cover House", text: "MERN eCommerce store with admin and user panels and role based access.", tags: "MongoDB · Express · React · Node.js",
    images: [
      { src: "/projects/best-1-cover-house/1.jpg", alt: "Best 1 Cover House storefront home page with phone case carousel" },
      { src: "/projects/best-1-cover-house/2.jpg", alt: "Best 1 Cover House product detail page for a phone case" },
      { src: "/projects/best-1-cover-house/3.jpg", alt: "Best 1 Cover House admin dashboard with sales cards and monthly sales chart" },
    ],
  },
  { n: "05", title: "Nearby Pets India", text: "WhatsApp orchestration platform.", tags: "WhatsApp · Automation" },
  {
    n: "06", title: "Pioneer Credit Solution", text: "Financial services website with SEO and tag management.", tags: "WordPress · Next.js · SEO · GTM",
    images: [
      { src: "/projects/pioneer-credit/1.jpg", alt: "Pioneer Credit Solution services section with credit repair, score boosting and business loan cards" },
      { src: "/projects/pioneer-credit/2.jpg", alt: "Why choose us section with experience stats and trust points" },
      { src: "/projects/pioneer-credit/3.jpg", alt: "Credit score check section with four feature cards" },
      { src: "/projects/pioneer-credit/4.jpg", alt: "Mobile app install call to action section" },
    ],
  },
  {
    n: "07", title: "Lehmann Insurance Agency", text: "SEO optimized agency website with an animated interface.", tags: "Next.js · Tailwind · Supabase · Framer Motion",
    images: [
      { src: "/projects/lehmann-insurance/1.jpg", alt: "Lehmann Insurance Agency home page hero with trust cards" },
      { src: "/projects/lehmann-insurance/2.jpg", alt: "Why choose us section with four benefit cards" },
      { src: "/projects/lehmann-insurance/3.jpg", alt: "Policies page listing auto and boat insurance" },
    ],
  },
  {
    n: "08", title: "Noteez", text: "Privacy first journaling app with four writing modes. Data stays in the browser.", tags: "Next.js · Local storage",
    images: [
      { src: "/projects/noteez/1.jpg", alt: "Noteez landing page hero with a phone mockup in dark theme" },
      { src: "/projects/noteez/2.jpg", alt: "Noteez four writing modes: notes, worries, ideas and gratitude" },
      { src: "/projects/noteez/3.jpg", alt: "Noteez closing call to action section" },
    ],
  },
  {
    n: "09", title: "PostGen AI", text: "Social media post generator powered by Google Gemini.", tags: "React · Tailwind · Google Gemini",
    images: [
      { src: "/projects/postgen-ai/1.jpg", alt: "PostGen AI form with platform, tone and variation options" },
    ],
  },
];

export const REVIEWS = [
  { text: "It was so great working with Pushti. She is highly technical, collaborative and has the ability to think 10 steps ahead and advice what's best needed engineering solution.", tags: ["Collaborative", "Committed to quality", "Solution oriented"], job: "Web App Development: Prototype to Launch" },
  { text: "Pushti developed a modern marketing website for our brand using Next.js and Supabase, and she delivered exceptional work. The site is fast, fully responsive, and SEO friendly.", tags: ["Reliable", "Detail oriented", "Professional"], job: "Next.js marketing website with Supabase" },
  { text: "Pushti was an outstanding front-end developer for our team and consistently delivered high-quality work with exceptional accuracy and attention to detail. She executed every request exactly as intended.", tags: ["Committed to quality", "Clear communicator", "Accountable for outcomes"], job: "Next.js Developer + UI Stylist" },
  { text: "Pushti is very detail oriented and takes her time on tasks.", tags: ["Solution oriented", "Detail oriented"], job: "Next.js Developer + UI Stylist" },
];

export const JOBS = [
  { title: "React + Supabase developer to continue and stabilize an eSIM marketplace", meta: "Dec 2025 to Aug 2026 · took over an existing codebase" },
  { title: "Web App Development: Prototype to Launch", meta: "Jan 2026 to Jun 2026 · AI app development" },
  { title: "Modern marketing website with a Supabase backend", meta: "Feb 2026 · Next.js, SEO" },
  { title: "Next.js Developer + UI Stylist", meta: "Jan 24 to Feb 6, 2026 · Tailwind UI" },
  { title: "Next.js Developer + UI Stylist", meta: "Jan 13 to Jan 24, 2026" },
  { title: "Full Stack Developer for a Next.js project", meta: "Aug 2025 to Sep 2025" },
];

export const TRAITS = [
  { label: "Committed to quality", count: 3 },
  { label: "Detail oriented", count: 3 },
  { label: "Solution oriented", count: 3 },
  { label: "Accountable for outcomes", count: 2 },
  { label: "Clear communicator", count: 2 },
];
