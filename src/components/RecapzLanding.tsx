import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Literata, Onest } from "next/font/google";
import { DragRail } from "./DragRail";
import { localePath, type Locale } from "@/lib/i18n/config";

const APP_STORE_URL =
  "https://apps.apple.com/app/recapz-daily-reflection/id6757631286";

const serif = Literata({
  variable: "--font-rc-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const sans = Onest({
  variable: "--font-rc-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const TITLE = "Recapz — A quiet place for your days";
const DESCRIPTION =
  "Notice how you feel as the day unfolds. Capture moments in seconds, watch your emotional colors blend into a living orb, and keep everything private on your iPhone.";

/** One English page served under every locale prefix; index only the bare one. */
export const recapzMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/recapz" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://sponom.dev/recapz",
    siteName: "sponom.dev",
    images: [{ url: "/recapz-og.png", width: 1024, height: 1024 }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/recapz-og.png"],
  },
};

function AppleMark() {
  return (
    <svg
      width="17"
      height="20"
      viewBox="0 0 17 20"
      fill="currentColor"
      aria-hidden
    >
      <path d="M14.02 10.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.61-1.7-3.18-1.72-1.35-.14-2.64.79-3.33.79-.69 0-1.74-.77-2.87-.75-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.31-3.5zM11.85 3.86c.6-.74 1.01-1.75.9-2.76-.87.04-1.93.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.5 2.57-1.23z" />
    </svg>
  );
}

function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block hover:opacity-80 transition-opacity ${className}`}
    >
      <Image
        src="/decider/app-store-badge.svg"
        alt="Download on the App Store"
        width={160}
        height={54}
        className="h-[54px] w-auto"
      />
    </a>
  );
}

const MOMENTS = [
  { time: "08:40", state: "Calm", note: "Morning coffee", color: "#4ba3f7" },
  { time: "14:15", state: "Focused", note: "Deep work", color: "#9c6ade" },
  { time: "19:30", state: "Grateful", note: "Walk outside", color: "#98cc3b" },
];

const STEPS = [
  {
    n: "01",
    t: "Pause & notice",
    d: "Tap how you feel in ten seconds. No blank pages to stare at, no pressure to write paragraphs.",
  },
  {
    n: "02",
    t: "Watch your day come alive",
    d: "Each check-in blends a new color into your living orb, showing your day as it actually unfolded.",
  },
  {
    n: "03",
    t: "Patterns reveal themselves",
    d: "Over days and weeks, notice what lifts your energy or drains you — without streaks or judgment.",
  },
];

const SCREENS = [
  { src: "/recapz/01-home.webp", label: "Main orb screen" },
  { src: "/recapz/02-patterns.webp", label: "Discover patterns" },
  { src: "/recapz/03-feeling.webp", label: "How are you feeling" },
  { src: "/recapz/04-checkin.webp", label: "Quick daily check-in" },
  { src: "/recapz/05-insights.webp", label: "Emotional insights" },
  { src: "/recapz/06-settings.webp", label: "Private settings" },
];

const PRINCIPLES = [
  {
    badge: "100% OFFLINE",
    title: "No cloud, no servers",
    why: "Everything lives locally on your iPhone. There is no server to sync with or breach.",
  },
  {
    badge: "NO ACCOUNTS",
    title: "Open it and check in",
    why: "No sign-up, no email address, no password. Your emotional world stays yours from day one.",
  },
  {
    badge: "NO STREAKS",
    title: "Skip a day without guilt",
    why: "Reflection shouldn’t feel like another chore. Check in once, three times, or take a break.",
  },
  {
    badge: "ZERO TRACKING",
    title: "No analytics, no ads, no third-party SDKs",
    why: "Your feelings are never profiled, shared, or monetized. Delete the app and everything goes with it.",
  },
  {
    badge: "8 LANGUAGES",
    title: "Light & dark themes, 30 days of local history",
    why: "Designed to feel calm in any lighting, with optional local reminders scheduled right on your phone.",
  },
];

const FAQ = [
  {
    q: "Is my data private?",
    a: "Yes, completely. All your moments and patterns stay locally on your device. There are no servers, accounts, or analytics tracking your emotional data.",
  },
  {
    q: "How does the color system work?",
    a: "Each emotional state has its own color. When you check in, your feelings blend together in the living orb, creating a visual snapshot of your day without walls of text.",
  },
  {
    q: "Do I need to check in multiple times a day?",
    a: "Not at all. Check in whenever it feels right — once a day, a few times, or whenever you want to pause and notice. There are no streaks or penalties.",
  },
  {
    q: "What happens to my data if I delete the app?",
    a: "Since everything is stored locally on your device, deleting the app permanently removes all your check-ins unless included in your own Apple iCloud device backup.",
  },
  {
    q: "Is Recapz a replacement for therapy?",
    a: "No. Recapz is a personal self-reflection tool, not a medical device or mental health treatment. If you are struggling, please reach out to a qualified professional.",
  },
];

const RECAPZ_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Recapz",
      url: "https://sponom.dev/recapz/",
      downloadUrl: APP_STORE_URL,
      description: DESCRIPTION,
      image: "https://sponom.dev/recapz-og.png",
      operatingSystem: "iOS",
      applicationCategory: "HealthApplication",
      author: {
        "@type": "Person",
        name: "Sergei Ponomarev",
        url: "https://sponom.dev/",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    },
  ],
};

export default function RecapzLanding({ locale }: { locale: Locale }) {
  return (
    <div
      className={`rc-page relative isolate min-h-dvh overflow-x-clip scheme-light font-rc-body text-rc-label ${serif.variable} ${sans.variable}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(RECAPZ_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      {/* Quiet lavender paper backdrop */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-rc-base after:content-[''] after:absolute after:inset-0 after:bg-[radial-gradient(65ch_55ch_at_15%_-5%,rgb(124_92_196_/_0.11),transparent_70%),radial-gradient(55ch_50ch_at_95%_20%,rgb(75_163_247_/_0.09),transparent_70%),radial-gradient(60ch_50ch_at_50%_100%,rgb(255_156_42_/_0.06),transparent_75%)]"
      />

      {/* Sticky frosted header */}
      <div className="rc-sticky-header sticky top-0 z-20">
        <header className="max-w-6xl mx-auto px-6 py-3 sm:py-4 flex items-center justify-between gap-6">
          <span className="flex items-center gap-3 rc-display text-[1.5rem] sm:text-[1.85rem] tracking-tight">
            <Image
              src="/recapz-logo.png"
              alt=""
              width={40}
              height={40}
              className="rounded-[10px] ring-1 ring-black/6"
              priority
            />
            Recapz
          </span>
          <nav className="flex items-center gap-5 sm:gap-7 text-[0.8125rem] text-rc-label-2">
            <a
              href="#faq"
              className="hidden sm:inline hover:text-rc-label transition-colors"
            >
              FAQ
            </a>
            <Link
              href={localePath(locale)}
              className="hidden sm:inline hover:text-rc-label transition-colors"
            >
              Other projects
            </Link>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rc-accent text-white text-[0.8125rem] font-semibold no-underline hover:bg-rc-accent-deep hover:-translate-y-px transition-all [&>svg]:w-[13px] [&>svg]:h-[15px]"
            >
              <AppleMark />
              Get the app
            </a>
          </nav>
        </header>
      </div>

      <main className="relative z-1">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-24 pb-16 sm:pb-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="rc-display text-[2.45rem] sm:text-[3.5rem] lg:text-[4rem] mb-7 max-w-[13ch]">
              Notice how you feel. One moment at a time.
            </h1>
            <p className="rc-lede max-w-md mb-9">
              A quiet place for your days. Capture how you feel as it happens,
              watch your emotional colors blend into a living orb, and see your
              day as it really was — not as memory rewrites it.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <AppStoreBadge />
              <span className="text-sm text-rc-label-2">
                100% Offline · No account · On-device only
              </span>
            </div>
          </div>

          {/* Signature product artifact: the Living Orb */}
          <figure className="p-6 rounded-[24px] border border-rc-hairline bg-rc-surface/90 backdrop-blur-xl shadow-[0_24px_60px_-30px_rgb(124_92_196_/_0.25)]">
            <div className="flex flex-col items-center py-4">
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 mb-6 flex items-center justify-center">
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-full blur-2xl opacity-55"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, #4ba3f7, transparent 55%), radial-gradient(circle at 72% 35%, #9c6ade, transparent 55%), radial-gradient(circle at 35% 75%, #98cc3b, transparent 55%), radial-gradient(circle at 70% 72%, #ff9c2a, transparent 55%)",
                  }}
                />
                <div
                  aria-hidden
                  className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full animate-[rc-breathe_7s_ease-in-out_infinite] motion-reduce:animate-none shadow-[inset_0_0_28px_rgb(255_255_255_/_0.65),0_12px_36px_-10px_rgb(124_92_196_/_0.45)]"
                  style={{
                    background:
                      "radial-gradient(circle at 28% 28%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 42%), radial-gradient(circle at 25% 32%, #4ba3f7 0%, transparent 56%), radial-gradient(circle at 75% 30%, #9c6ade 0%, transparent 56%), radial-gradient(circle at 34% 76%, #98cc3b 0%, transparent 56%), radial-gradient(circle at 74% 74%, #ff9c2a 0%, transparent 56%), linear-gradient(135deg, #f85c5c 0%, #9c6ade 100%)",
                  }}
                />
              </div>

              <div className="w-full grid gap-2">
                {MOMENTS.map((m) => (
                  <div
                    key={m.time}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-rc-tint/70 border border-rc-hairline text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: m.color }}
                      />
                      <span className="font-medium text-rc-label">
                        {m.state}
                      </span>
                      <span className="text-rc-label-2">· {m.note}</span>
                    </div>
                    <span className="text-xs font-mono text-rc-label-2">
                      {m.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="mt-3 pt-3 border-t border-rc-hairline text-[0.8125rem] leading-relaxed text-rc-label-2 text-center">
              Each feeling adds a color. No scores, no streaks, no judgment.
            </figcaption>
          </figure>
        </section>

        {/* ── How it works ─────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-rc-hairline">
          <h2 className="rc-display text-3xl sm:text-4xl mb-12 max-w-xl">
            A moment to breathe. Your day, honestly remembered.
          </h2>
          <ol className="grid sm:grid-cols-3 gap-8 sm:gap-10">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="rc-eyebrow block mb-3">{s.n}</span>
                <h3 className="rc-display text-xl mb-2">{s.t}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-rc-label-2">
                  {s.d}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── See it in action ─────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-rc-hairline">
          <div className="mb-12">
            <p className="rc-eyebrow mb-4">See it in action</p>
            <h2 className="rc-display text-3xl sm:text-4xl mb-6 max-w-3xl">
              Quiet moments. Living colors. Gentle patterns.
            </h2>
            <p className="rc-lede max-w-lg">
              Notice how you feel throughout the day in a calm space built for
              your phone — not for feeds.
            </p>
          </div>
          <div>
            <DragRail className="flex gap-4 sm:gap-6 overflow-x-auto overscroll-x-contain pt-2 pb-6 scrollbar-thin scrollbar-thumb-black/15 scrollbar-track-transparent hover:scrollbar-thumb-black/30">
              {SCREENS.map((s) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.label}
                  width={640}
                  height={1386}
                  loading="lazy"
                  className="shrink-0 w-[min(280px,calc(100vw-6rem))] h-auto rounded-2xl shadow-md border border-black/6"
                />
              ))}
            </DragRail>
          </div>
        </section>

        {/* ── Quiet by design ──────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-rc-hairline">
          <div className="max-w-2xl mb-12">
            <p className="rc-eyebrow mb-4">Quiet by design</p>
            <h2 className="rc-display text-3xl sm:text-4xl mb-5">
              Your emotional world belongs only to you.
            </h2>
            <p className="rc-lede">
              A reflection app shouldn&rsquo;t ask for an account, upload your
              feelings to a server, or guilt-trip you with broken streaks.
            </p>
          </div>
          <dl className="grid gap-2.5">
            {PRINCIPLES.map((p) => (
              <div
                key={p.badge}
                className="grid sm:grid-cols-[10rem_1fr] gap-x-4 gap-y-2 items-baseline px-5 py-4 rounded-[20px] border border-rc-hairline bg-rc-surface/85"
              >
                <span className="sm:row-start-1 sm:self-center text-[0.6875rem] font-bold tracking-widest text-rc-accent whitespace-nowrap">
                  {p.badge}
                </span>
                <dt className="rc-display text-lg text-rc-label">{p.title}</dt>
                <dd className="sm:col-start-2 text-[0.9375rem] leading-relaxed text-rc-label-2">
                  {p.why}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section
          id="faq"
          className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-rc-hairline scroll-mt-24"
        >
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <h2 className="rc-display text-3xl sm:text-4xl lg:sticky lg:top-10 lg:self-start">
              Questions people ask.
            </h2>
            <div>
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group border-b border-rc-hairline first:border-t first:border-rc-hairline"
                >
                  <summary className="flex items-baseline justify-between gap-6 py-5 cursor-pointer list-none rc-display text-lg hover:text-rc-accent transition-colors [&::-webkit-details-marker]:hidden after:content-['+'] after:shrink-0 after:text-xl after:leading-none after:text-rc-label-2 after:transition-transform group-open:after:rotate-45">
                    {f.q}
                  </summary>
                  <p className="pb-5 max-w-[56ch] leading-relaxed text-rc-label-2">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-1 max-w-6xl mx-auto px-6 py-12 sm:py-14 border-t border-rc-hairline text-sm text-rc-label-2">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <p className="rc-display text-xl text-rc-label mb-3">Recapz</p>
            <p className="max-w-xs leading-relaxed">
              A quiet place for your days. Built for real life, kept on your
              iPhone.
            </p>
            <AppStoreBadge className="mt-5" />
          </div>
          <nav className="flex flex-col gap-3">
            <span className="rc-eyebrow text-[0.625rem]">Legal</span>
            <Link
              href="/recapz/privacy/"
              className="hover:text-rc-label transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/recapz/terms/"
              className="hover:text-rc-label transition-colors"
            >
              Terms
            </Link>
            <a
              href="mailto:sponom.dev@gmail.com"
              className="hover:text-rc-label transition-colors"
            >
              Contact
            </a>
          </nav>
          <nav className="flex flex-col gap-3">
            <span className="rc-eyebrow text-[0.625rem]">More</span>
            <a href="#faq" className="hover:text-rc-label transition-colors">
              FAQ
            </a>
            <Link
              href={localePath(locale)}
              className="hover:text-rc-label transition-colors"
            >
              Other projects
            </Link>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-rc-label transition-colors"
            >
              App Store
            </a>
          </nav>
        </div>
        <p className="mt-12 pt-6 border-t border-rc-hairline text-[0.8125rem]">
          © {new Date().getFullYear()} Sponom Dev. 100% offline, no accounts, no
          tracking.
        </p>
      </footer>
    </div>
  );
}
