import { APP_STORE_URL, GOOGLE_PLAY_URL, SITE } from "@/lib/schema";

// All link-in-bio copy and destinations live here. Replace null with verified profile URLs.
export const linksConfig = {
  brand: "Detach",
  tagline: "Less scrolling. More living.",
  description: "Take back control of your screen time with one simple tap.",
  title: "Detach | Less scrolling. More living.",
  links: [
    { label: "Shop Detach", url: `${SITE}/shop`, icon: "shop", primary: true },
    { label: "Download for iPhone", url: APP_STORE_URL, icon: "apple" },
    { label: "Download for Android", url: GOOGLE_PLAY_URL, icon: "play" },
    { label: "Detach Guardian | Parental Controls", url: "https://detachguardian.com", icon: "guardian" },
    { label: "How Detach Works", url: `${SITE}/#how-it-works`, icon: "how" },
    { label: "Visit Our Website", url: SITE, icon: "website" },
    { label: "Contact & Support", url: `${SITE}/contact`, icon: "contact" },
  ],
  socials: [
    { label: "Instagram", icon: "instagram", url: null }, // TODO: official Instagram profile URL
    { label: "TikTok", icon: "tiktok", url: null }, // TODO: official TikTok profile URL
    { label: "YouTube", icon: "youtube", url: null }, // TODO: official YouTube profile URL
    { label: "LinkedIn", icon: "linkedin", url: null }, // TODO: official LinkedIn profile URL
  ] as { label: string; icon: string; url: string | null }[],
};