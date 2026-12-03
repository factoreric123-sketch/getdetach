import { useEffect } from "react";
import { ArrowUpRight, ShoppingBag, ShieldCheck, Mail, BookOpen, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { linksConfig } from "@/data/linksConfig";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";

const icons: Record<string, LucideIcon> = {
  shop: ShoppingBag, guardian: ShieldCheck, contact: Mail, practices: BookOpen,
};

function LinkIcon({ name }: { name: string }) {
  const Icon = icons[name];
  if (Icon) return <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />;
  if (name === "apple") {
    return (
      <svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 54" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M5 4.5 31.8 27 5 49.5V4.5Z" fill="currentColor" />
      <path d="m31.8 27 7.7-6.5c2.5-2.1 2.5-5.3-.1-7.1L9.4 1.1A8.2 8.2 0 0 0 5 0v4.5L31.8 27Z" fill="currentColor" opacity=".72" />
      <path d="m31.8 27 7.7 6.5c2.5 2.1 2.5 5.3-.1 7.1L9.4 52.9A8.2 8.2 0 0 1 5 54v-4.5L31.8 27Z" fill="currentColor" opacity=".48" />
    </svg>
  );
}

export default function Links() {
  useEffect(() => {
    setCanonical("/links");
    setSocialMeta({ title: linksConfig.title, description: linksConfig.description, path: "/links" });
    return () => { resetCanonical(); resetSocialMeta(); };
  }, []);

  return (
    <main className="min-h-screen bg-background px-5 py-10 text-foreground sm:py-14">
      <div className="mx-auto w-full max-w-[420px]">
        <header className="mb-8 text-center">
          <img src={logo} alt="Detach logo" width={64} height={64} className="mx-auto mb-4 h-16 w-16 rounded-xl" fetchPriority="high" />
          <h1 className="text-3xl font-bold !tracking-normal">{linksConfig.brand}</h1>
          <p className="mt-3 text-lg font-medium">{linksConfig.tagline}</p>
          <p className="mx-auto mt-2 max-w-[300px] text-sm leading-relaxed text-muted-foreground">{linksConfig.description}</p>
        </header>

        <nav aria-label="Detach links" className="flex flex-col gap-3">
          {linksConfig.links.map((link) => (
            <Button key={link.icon} asChild variant="secondary"
              className={`relative h-auto min-h-14 w-full justify-start gap-4 rounded-lg border px-4 py-4 text-foreground motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] ${"primary" in link && link.primary ? "border-foreground bg-foreground text-background hover:bg-foreground/90" : "border-border bg-card hover:border-foreground/30 hover:bg-secondary"}`}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                <LinkIcon name={link.icon} />
                <span className="flex-1 whitespace-normal text-left text-sm font-semibold leading-snug">{link.label}</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 opacity-60" />
              </a>
            </Button>
          ))}
        </nav>
      </div>
    </main>
  );
}
