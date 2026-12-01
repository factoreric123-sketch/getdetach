import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";

const practices = [
  {
    title: "Give your card a home",
    text: "Keep your Detach card somewhere you have to get up to reach, like the kitchen or another room. Avoid keeping it beside your phone or in your pocket while focusing.",
  },
  {
    title: "Block distractions, not essentials",
    text: "Start with the apps you open without thinking. Leave the tools you need for work, navigation, and staying in touch available.",
  },
  {
    title: "Start small and repeat",
    text: "Try a short focus session during one part of your day. Build a routine that feels manageable before adding more blocked time.",
  },
  {
    title: "Schedule your distraction-free time",
    text: "Use schedules for moments you want to protect, like work, meals, or winding down before bed. Choose times that fit your actual routine.",
  },
  {
    title: "Set up your safety net first",
    text: "Review your emergency unlock settings before using Strict Mode. Test a session and make sure you can unlock with your card before committing to a longer block.",
  },
  {
    title: "Make room for something better",
    text: "Decide what you want to do instead of scrolling: read, take a walk, finish a task, or spend time with someone. Check your session history and adjust your routine as you go.",
  },
];

export default function BestPractices() {
  useEffect(() => {
    setCanonical("/best-practices");
    setSocialMeta({
      title: "Detach Best Practices | Detach",
      description: "Build a better focus routine with Detach: card placement, app selection, schedules, and a safety net before Strict Mode.",
      path: "/best-practices",
    });
    return () => { resetCanonical(); resetSocialMeta(); };
  }, []);

  return (
    <main className="min-h-screen bg-background px-5 py-8 text-foreground sm:py-12">
      <div className="mx-auto max-w-2xl">
        <Button asChild variant="ghost" className="mb-8 gap-2 px-0 hover:bg-transparent hover:text-foreground/80">
          <Link to="/links"><ArrowLeft className="h-4 w-4" aria-hidden="true" />Detach links</Link>
        </Button>
        <header className="mb-10">
          <img src={logo} alt="Detach logo" width={56} height={56} className="mb-5 h-14 w-14 rounded-lg" />
          <h1 className="text-3xl font-bold sm:text-4xl">Detach Best Practices</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Less scrolling. More living. A few small habits can make your focus sessions count.</p>
        </header>
        <ol className="divide-y divide-border border-y border-border">
          {practices.map((practice, index) => (
            <li key={practice.title} className="flex gap-4 py-6 sm:gap-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold tabular-nums" aria-hidden="true">{index + 1}</span>
              <div className="min-w-0">
                <h2 className="text-lg font-semibold">{practice.title}</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{practice.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/detach-faq" className="text-sm text-foreground underline underline-offset-4 hover:text-foreground/80">Setup & FAQ</Link>
          <Button asChild variant="secondary" className="gap-2"><Link to="/contact">Contact & Support<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
        </footer>
      </div>
    </main>
  );
}