export const site = {
  name: "InferDove",
  tagline: "Hospitality intelligence for hotel management groups",
  description:
    "InferDove gives hotel management groups fast portfolio analytics, data they can trust, and AI answers grounded in their own numbers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://inferdove.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@inferdove.com",
};

export const demoHref = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
  "InferDove demo request",
)}`;

export const nav = [
  { label: "Platform", href: "#platform" },
  { label: "Data Health", href: "#data-health" },
  { label: "AI Analyst", href: "#ai-analyst" },
  { label: "Security", href: "#security" },
  { label: "How we work", href: "#how-we-work" },
];
