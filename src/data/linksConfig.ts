import { APP_STORE_URL, GOOGLE_PLAY_URL, SITE } from "@/lib/schema";

// All link-in-bio copy and destinations live here.
export const linksConfig = {
  brand: "Detach",
  tagline: "Less scrolling. More living.",
  description: "Take back control of your screen time with one simple tap.",
  title: "Detach | Less scrolling. More living.",
  links: [
    { label: "Shop Detach", url: `${SITE}/shop`, icon: "shop" },
    { label: "Detach App Store", url: APP_STORE_URL, icon: "apple" },
    { label: "Detach Play Store", url: GOOGLE_PLAY_URL, icon: "play" },
    { label: "Detach Step-by-Step Guide", url: `${SITE}/setup`, icon: "guide" },
    { label: "Detach Best Practices", url: `${SITE}/best-practices`, icon: "practices" },
    { label: "Detach Guardian | Parental Controls", url: "https://detachguardian.com", icon: "guardian" },
    { label: "Detach Guardian App Store", url: "https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922", icon: "apple" },
    { label: "Detach Guardian Step-by-Step Guide", url: "https://www.detachguardian.com/setup", icon: "guide" },
    { label: "Contact & Support", url: `${SITE}/contact`, icon: "contact" },
  ],
};
