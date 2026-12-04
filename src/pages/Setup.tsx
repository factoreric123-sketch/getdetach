import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import StoreBadges from "@/components/StoreBadges";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import allowScreenTime from "@/assets/setup/02-allow-screen-time.jpg";
import pickApps from "@/assets/setup/03-pick-apps.jpg";
import emergencyUnlocks from "@/assets/setup/04-emergency-unlocks.jpg";
import strictMode from "@/assets/setup/05-strict-mode.jpg";
import alwaysBlocked from "@/assets/setup/06-always-blocked.jpg";
import startTapButton from "@/assets/setup/07-start-tap-button.jpg";
import startScanCard from "@/assets/setup/08-start-scan-card.jpg";
import startPressAndHold from "@/assets/setup/09-start-press-and-hold.jpg";
import endTapButton from "@/assets/setup/10-end-tap-button.jpg";
import endScanCard from "@/assets/setup/11-end-scan-card.jpg";
import emergencyOverride from "@/assets/setup/12-emergency-override.jpg";
import timeLimit from "@/assets/setup/13-time-limit.jpg";
import modes from "@/assets/setup/14-modes.jpg";
import schedule from "@/assets/setup/15-schedule.jpg";

const PATH = "/setup";
const CARD = "rounded-2xl border border-border bg-card p-5 md:p-7";
const BODY = "text-base md:text-[17px] text-muted-foreground leading-relaxed";
const LINK = "text-foreground underline underline-offset-4 hover:text-foreground/80";

const sections = [
  { id: "part-1", label: "Part 1", title: "Set up the app" },
  { id: "part-2", label: "Part 2", title: "Make it stick" },
  { id: "part-3", label: "Part 3", title: "Everyday use" },
  { id: "part-4", label: "Part 4", title: "Extras" },
  { id: "best-practices", label: "Tips", title: "Best practices" },
  { id: "need-help", label: "Help", title: "Need help?" },
];

const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-foreground">{children}</strong>
);

const Optional = () => (
  <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 align-middle text-xs font-bold uppercase tracking-wider text-muted-foreground">
    Optional
  </span>
);

type Picture = { src: string; width: number; height: number; alt: string };

const Screenshot = ({ src, width, height, alt }: Picture) => (
  <img
    src={src}
    width={width}
    height={height}
    alt={alt}
    loading="lazy"
    className="block w-full h-auto rounded-xl border border-border bg-white"
  />
);

const PartHeader = ({ id, label, title, optional, children }: {
  id: string; label: string; title: string; optional?: boolean; children: ReactNode;
}) => (
  <header id={id} className="scroll-mt-20 text-center mb-6 md:mb-8">
    <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
      {label} {optional && <Optional />}
    </p>
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight !leading-snug mb-3">{title}</h2>
    <p className={`${BODY} max-w-2xl mx-auto`}>{children}</p>
  </header>
);

const StepTitle = ({ number, children }: { number: number; children: ReactNode }) => (
  <div className="flex items-start gap-3 mb-3">
    <span
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-base font-bold"
      aria-hidden="true"
    >
      {number}
    </span>
    <h3 className="text-xl md:text-2xl font-bold leading-snug pt-0.5">
      <span className="sr-only">Step {number}. </span>
      {children}
    </h3>
  </div>
);

const Step = ({ number, title, picture, children }: {
  number: number; title: ReactNode; picture?: Picture; children: ReactNode;
}) => (
  <section
    className={`${CARD} ${picture ? "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,280px)] md:gap-8 md:items-start" : ""}`}
  >
    <div>
      <StepTitle number={number}>{title}</StepTitle>
      <div className={`${BODY} space-y-3`}>{children}</div>
    </div>
    {picture && (
      <div className="mt-5 md:mt-0 max-w-[340px] mx-auto w-full md:max-w-none">
        <Screenshot {...picture} />
      </div>
    )}
  </section>
);

const PictureStep = ({ number, title, items }: {
  number: number; title: string; items: { title: string; text: ReactNode; picture: Picture }[];
}) => (
  <section className={CARD}>
    <StepTitle number={number}>{title}</StepTitle>
    <div className="mt-5 grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="max-w-[340px] mx-auto w-full md:max-w-none">
          <Screenshot {...item.picture} />
          <h4 className="mt-3 text-lg font-bold text-foreground">{item.title}</h4>
          <p className={BODY}>{item.text}</p>
        </div>
      ))}
    </div>
  </section>
);

const Extra = ({ title, picture, children }: { title: string; picture: Picture; children: ReactNode }) => (
  <section className={`${CARD} flex flex-col`}>
    <h3 className="text-xl font-bold mb-2 !leading-snug">{title}</h3>
    <div className={`${BODY} space-y-3 mb-5`}>{children}</div>
    <div className="mt-auto max-w-[340px] mx-auto w-full md:max-w-none">
      <Screenshot {...picture} />
    </div>
  </section>
);

const tips = [
  { title: "Give your card a home", text: "Keep it somewhere you have to get up to reach, like the kitchen. Not in your pocket or next to your phone." },
  { title: "Block distractions, not essentials", text: "Start with the apps you open without thinking. Leave maps, messages and work apps open." },
  { title: "Start small", text: "Try one short session a day. Add more once it feels easy." },
  { title: "Use schedules", text: "Protect the times that matter, like work, meals or bedtime." },
];

const help: { question: string; answer: ReactNode }[] = [
  {
    question: "My apps didn't lock",
    answer: <>Tap <B>Mode</B> and check that your mode has apps in it. If you see a red bar on the Detach screen, tap it.</>,
  },
  {
    question: "My card won't scan",
    answer: "Hold it flat and still against the top back of your iPhone. Take off a thick case.",
  },
  {
    question: "It says I have too many websites",
    answer: <>iOS can only block 50 websites at once. <B>Always Blocked</B> and your mode share those 50, so remove a few from either one.</>,
  },
  { question: "I can't change my modes", answer: "A session is running. End it first." },
  {
    question: "I lost my card",
    answer: <><Link to="/contact" className={LINK}>Contact us</Link>.</>,
  },
];

const Setup = () => {
  useEffect(() => {
    setCanonical(PATH);
    setSocialMeta({
      title: "Detach Setup Guide",
      description: "Set up Detach on your iPhone in about 10 minutes, with pictures for each step.",
      path: PATH,
    });
    // ScrollToTop runs first on load, so links like /setup#part-2 need to scroll again.
    const { hash } = window.location;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    return () => {
      resetCanonical();
      resetSocialMeta();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight !leading-[1.15]">Set up Detach</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Watch the video, or follow the written steps below.
            </p>
            <iframe
              src="https://www.youtube-nocookie.com/embed/o2kmwgItQV4?rel=0&playsinline=1"
              title="How to set up Detach, step by step"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="my-8 mx-auto block aspect-[9/16] w-full max-w-[320px] rounded-2xl border border-border bg-black"
            />
            <p className={`${BODY} max-w-xl mx-auto`}>
              <B>Using an iPad?</B> iPads can't scan the card. Use a QR code instead.{" "}
              <a href="#ipad" className={LINK}>See how</a>.
            </p>
            <p className={`${BODY} mt-3 max-w-xl mx-auto`}>
              <B>Using Android?</B> These steps are for iPhone, so your screens may look different.{" "}
              <Link to="/contact" className={LINK}>Contact us</Link> for help.
            </p>
          </div>

          <nav aria-label="Setup sections" className="mb-16">
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 no-underline transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-widest text-primary">{section.label}</span>
                      <span className="block text-base md:text-lg font-semibold text-foreground leading-snug">{section.title}</span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mb-16">
            <PartHeader id="part-1" label="Part 1" title="Set up the app">
              Download <B>Detach</B>, open it and answer the 3 quick questions.
            </PartHeader>
            <StoreBadges className="justify-center mb-8" />
            <div className="space-y-4">
              <Step
                number={1}
                title="Allow Screen Time access"
                picture={{ src: allowScreenTime, width: 1020, height: 627, alt: "Apple's message saying Detach would like to access Screen Time, with the Continue button outlined" }}
              >
                <p>Tap <B>Allow</B>. When Apple's message appears, tap <B>Continue</B>, not Don't Allow. Then tap <B>Allow with Passcode</B> and enter your iPhone passcode.</p>
                <p>Detach needs this to block anything.</p>
              </Step>
              <Step
                number={2}
                title="Pick what to block"
                picture={{ src: pickApps, width: 1020, height: 959, alt: "Choose Activities list with Social and Games ticked and a blue tick button at the top" }}
              >
                <p>Tap <B>Choose Apps</B>. Tick a group like <B>Social</B> or <B>Games</B>, or tap its name to pick single apps. You can pick up to 50.</p>
                <p>Tap the <B>blue tick</B> at the top, then <B>Continue</B>. You can change this later.</p>
              </Step>
              <Step
                number={3}
                title="Choose your emergency unlocks"
                picture={{ src: emergencyUnlocks, width: 1020, height: 1053, alt: "Emergency unlocks screen with the number of unlocks in blue" }}
              >
                <p>When it asks about a schedule, tap <B>Skip for now</B>. Tap <B>Continue</B> on the screen about your card.</p>
                <p>Emergency unlocks end a session when you don't have your card. Tap the blue number to change how many you get. Fewer is stricter. You have 24 hours to change your mind.</p>
              </Step>
              <Step number={4} title="Finish">
                <p>Tap <B>Continue</B> until you see <B>Start Using Detach</B>, then tap it.</p>
              </Step>
            </div>
          </div>

          <div className="mb-16">
            <PartHeader id="part-2" label="Part 2" title="Make it stick">
              This stops you getting out of a session the easy way. Both are in the <B>Settings</B> tab.
            </PartHeader>
            <div className="space-y-4">
              <Step
                number={1}
                title="Turn on Strict Mode"
                picture={{ src: strictMode, width: 1020, height: 419, alt: "Strict Mode in Detach settings with its switch turned on" }}
              >
                <p>Tap the switch. Green means on. Now you can't delete Detach to get out of a session.</p>
              </Step>
              <Step
                number={2}
                title={<>Set up Always Blocked <Optional /></>}
                picture={{ src: alwaysBlocked, width: 1020, height: 584, alt: "Always Blocked screen with Apps and Websites rows" }}
              >
                <p>For apps you never want to open. They stay blocked all the time, even with no session running.</p>
                <p>Tap <B>Always Blocked</B>, pick your apps and tap <B>Save</B>.</p>
              </Step>
            </div>
          </div>

          <div className="mb-16">
            <PartHeader id="part-3" label="Part 3" title="Everyday use">
              Your card locks your apps, and your card unlocks them.
            </PartHeader>
            <div className="space-y-4">
              <PictureStep
                number={1}
                title="Start a session"
                items={[
                  {
                    title: "Tap the black button",
                    text: "It's on the Detach screen.",
                    picture: { src: startTapButton, width: 1020, height: 1066, alt: "Detach screen with the black button to start a session outlined" },
                  },
                  {
                    title: "Scan your card",
                    text: <>Hold it flat against the <B>top back</B> of your iPhone. Your apps lock right away.</>,
                    picture: { src: startScanCard, width: 720, height: 752, alt: "Detach card held flat against the top back of an iPhone to start a session" },
                  },
                  {
                    title: "Or press and hold",
                    text: "No card with you? Hold the button until it fills up.",
                    picture: { src: startPressAndHold, width: 1020, height: 1066, alt: "Detach button filling up while it is pressed and held" },
                  },
                ]}
              />
              <PictureStep
                number={2}
                title="End a session"
                items={[
                  {
                    title: "Tap End Detach",
                    text: "The screen is dark while a session is running.",
                    picture: { src: endTapButton, width: 1020, height: 1066, alt: "Dark Detach screen during a session with the End Detach button outlined" },
                  },
                  {
                    title: "Scan your card again",
                    text: "Same spot, top back of your iPhone. Your apps open again.",
                    picture: { src: endScanCard, width: 720, height: 752, alt: "Detach card held against the top back of an iPhone to end a session" },
                  },
                  {
                    title: "No card with you?",
                    text: <>Tap <B>Settings</B>, then <B>Use Emergency Override</B>. You only get a set number, so save them for real emergencies.</>,
                    picture: { src: emergencyOverride, width: 1020, height: 761, alt: "Use Emergency Override button in Detach settings" },
                  },
                ]}
              />
              <section className="rounded-2xl border border-accent/30 bg-accent/10 p-5 md:p-7">
                <h3 className="text-xl font-bold text-accent mb-2 !leading-snug">Quick test</h3>
                <p className="text-base md:text-[17px] leading-relaxed text-foreground/90">
                  Start a session and open a blocked app. It should be locked. Then end the session with your card.
                </p>
              </section>
            </div>
          </div>

          <div className="mb-16">
            <PartHeader id="part-4" label="Part 4" title="Extras" optional>
              You're already set up. Add these whenever you like.
            </PartHeader>
            <div className="grid gap-4 md:grid-cols-3">
              <Extra
                title="Time limit"
                picture={{ src: timeLimit, width: 1020, height: 835, alt: "Time limit picker with hours and minutes" }}
              >
                <p>Make a session end by itself.</p>
                <p>On the Detach screen, tap <B>∞</B>, pick the hours and minutes, and tap <B>Done</B>.</p>
              </Extra>
              <Extra
                title="More modes"
                picture={{ src: modes, width: 1020, height: 1215, alt: "Modes screen with a blue tick on the mode in use and a plus button" }}
              >
                <p>A mode is a list of apps and websites to block, like Work or Sleep.</p>
                <p>Tap <B>Mode</B>, then <B>+</B> to make one or the pencil to change one. The blue tick shows which one is in use.</p>
              </Extra>
              <Extra
                title="Schedules"
                picture={{ src: schedule, width: 1020, height: 1215, alt: "Schedule screen with start time, Timed end and repeat days" }}
              >
                <p>Block apps at set times, like every morning.</p>
                <p>Tap <B>Schedule</B>, then <B>+</B>. Set the start time and days, then tap <B>Save Schedule</B>. Turn on <B>Timed end</B> to stop at a set time, or leave it off to end with your card.</p>
              </Extra>
            </div>
          </div>

          <div className="mb-16">
            <PartHeader id="ipad" label="QR code" title="Using an iPad">
              iPads can't scan the card, so you scan a printed QR code with the camera instead.
            </PartHeader>
            <div className="space-y-4">
              <Step number={1} title="Turn it on">
                <p>In Detach, tap <B>Settings</B> and turn on <B>Use a QR Code</B>. Enter the 6-digit code from your Detach email.</p>
                <p>No code? <Link to="/contact" className={LINK}>Contact us</Link>.</p>
              </Step>
              <Step number={2} title="Print your QR code">
                <p>Tap <B>Download QR Code</B>, then save and print it. Keep it away from your iPad.</p>
              </Step>
              <Step number={3} title="Scan it to start and end a session">
                <p>Tap the black button and point the camera at your QR code. Do the same to end the session.</p>
              </Step>
            </div>
          </div>

          <div className="mb-16">
            <PartHeader id="best-practices" label="Tips" title="Best practices">
              Small habits that make Detach work better.
            </PartHeader>
            <div className="grid gap-4 md:grid-cols-2">
              {tips.map((tip) => (
                <section key={tip.title} className={CARD}>
                  <h3 className="text-xl font-bold mb-2 !leading-snug">{tip.title}</h3>
                  <p className={BODY}>{tip.text}</p>
                </section>
              ))}
            </div>
            <p className={`${BODY} mt-6 text-center`}>
              <Link to="/best-practices" className={LINK}>See all best practices</Link>
            </p>
          </div>

          <section id="need-help" className="scroll-mt-20" aria-labelledby="need-help-heading">
            <h2 id="need-help-heading" className="text-3xl md:text-4xl font-bold tracking-tight !leading-snug text-center mb-6">
              Need help?
            </h2>
            <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-5 py-1 md:px-7 md:py-2">
              {help.map((item) => (
                <AccordionItem key={item.question} value={item.question} className="border-border last:border-b-0">
                  <AccordionTrigger className="text-left text-base md:text-lg font-semibold py-5 hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className={BODY}>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Setup;
