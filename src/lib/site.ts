export const UPWORK_URL = "https://www.upwork.com/freelancers/pushtiv2";
export const BRAND = "Growth with Pushti";

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#reviews", label: "Reviews" },
  { href: "#record", label: "Track record" },
  { href: "#how", label: "How I work" },
  { href: "#faq", label: "FAQ" },
];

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
}[] = [
  { n: "01", title: "AutoAce RIS", text: "Multi tenant voice AI recall intelligence for an automotive client.", tags: "Retell AI · Next.js 14 · Supabase" },
  { n: "02", title: "AutoAce Scheduler", text: "Multi dealer appointment scheduling connected to the Reynolds and Reynolds DMS.", tags: "Integrations · Scheduling" },
  { n: "03", title: "Nearby Pets India", text: "WhatsApp orchestration platform.", tags: "WhatsApp · Automation" },
  { n: "04", title: "Pioneer Credit Solution", text: "Financial services website with SEO and tag management.", tags: "WordPress · Next.js · SEO · GTM" },
  { n: "05", title: "Lehmann Insurance Agency", text: "Agency website with an animated interface.", tags: "Next.js · Supabase · Framer Motion" },
  { n: "06", title: "Noteez", text: "Privacy first journaling app.", tags: "Next.js · Local storage" },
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
