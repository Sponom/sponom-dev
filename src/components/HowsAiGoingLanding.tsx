import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Onest } from "next/font/google";
import { DragRail } from "./DragRail";
import { localePath, type Locale } from "@/lib/i18n/config";

const LIVE_APP_URL = "https://howsaigoing.org/";
const GITHUB_URL = "https://github.com/Sponom/hows-ai-going";

const body = Onest({
  variable: "--font-ha-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const TITLE = "How’s AI Going? - Live Map of Real-World AI Usage";
const DESCRIPTION =
  "An anonymous live global map showing how everyday people around the world actually use AI across work, study, and daily life (or why they skip it), with a 12-month then & now comparison.";

/** One English page served under every locale prefix; index only the bare one. */
export const howsAiGoingMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/hows-ai-going" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://sponom.dev/hows-ai-going",
    siteName: "sponom.dev",
    images: [{ url: "/hows-ai-going-og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/hows-ai-going-og.png"],
  },
};

function Cta({
  href,
  size = "md",
  className = "",
  children,
}: {
  href: string;
  size?: "md" | "sm";
  className?: string;
  children: React.ReactNode;
}) {
  const base =
    "ha-cta-glow inline-flex items-center rounded-full no-underline transition-[transform,filter,box-shadow] duration-200 hover:brightness-108 hover:-translate-y-px active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ha-sky";
  const scale =
    size === "sm"
      ? "gap-1.5 px-4 py-2 text-[0.8125rem]"
      : "gap-2.5 px-6 py-3.5 text-[0.9375rem]";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${scale} ${className}`}
    >
      {children}
    </a>
  );
}

const VERDICTS = [
  {
    tier: "Never",
    title: "Old-School Mode",
    subtitle: "Running on 100% organic human brainpower.",
    color: "#4f46e5",
    width: "25%",
  },
  {
    tier: "Once in a while",
    title: "Casual Explorer",
    subtitle: "Dipping into AI whenever the mood strikes.",
    color: "#0891b2",
    width: "50%",
  },
  {
    tier: "Regularly",
    title: "AI Sidekick",
    subtitle: "Quietly letting AI handle the boring bits.",
    color: "#10b981",
    width: "75%",
  },
  {
    tier: "Every day",
    title: "Full Autopilot",
    subtitle: "Your day basically starts with a prompt.",
    color: "#eab308",
    width: "100%",
  },
];

const STEPS = [
  {
    n: "01",
    t: "Pick how often you use AI",
    d: "From Never to Every day, with your country and optional city auto-suggested at the edge.",
  },
  {
    n: "02",
    t: "Add context if you want",
    d: "Optionally tag your areas and everyday use cases, or tell us why you skip AI altogether.",
  },
  {
    n: "03",
    t: "See where you stand",
    d: "Compare your answer with locals, your area, and the global map, plus save a shareable card.",
  },
];

const SCREENS = [
  {
    src: "/hows-ai-going/01-map.webp",
    caption: "Explore countries, cities, areas, and real everyday use cases on one live map, with full 4-level frequency breakdowns.",
  },
  {
    src: "/hows-ai-going/02-compare.webp",
    caption: "Drag the World then & now split curtain to compare AI adoption across countries over the past 12 months.",
  },
  {
    src: "/hows-ai-going/03-verdict.webp",
    caption: "See how many locals answered the same as you, compare with your country and area, and download a 1080x1080 PNG card.",
  },
];

const PRINCIPLES = [
  {
    badge: "ZERO ACCOUNTS",
    title: "No sign-up, no personal data",
    why: "Open the map and check in immediately. Your browser keeps only a random local token so you can update your answer later.",
  },
  {
    badge: "NO RAW IPS",
    title: "Privacy built into the edge",
    why: "Raw IP addresses are never stored, only a daily salted SHA-256 hash for soft spam limits and coordinates rounded to ~11 km.",
  },
  {
    badge: "NON-USERS WELCOME",
    title: "Skipping AI is half the story",
    why: "Dedicated reasons for skeptics and holdouts, shown right inside each country card alongside AI use cases.",
  },
  {
    badge: "CALIBRATED",
    title: "No small-sample distortion",
    why: "Countries stay uncolored with live city pins until they cross minimum sample thresholds, so one vote never fakes a national trend.",
  },
  {
    badge: "7 LANGUAGES",
    title: "Built for a global crowd",
    why: "Full localization in EN, RU, ES, PT-BR, JA, KO, and DE, with Light and Dark modes and neutral disputed-territory borders.",
  },
];

const FAQ = [
  {
    q: "Is it really anonymous?",
    a: "Yes. There are no accounts, no emails, no personal data collected, and no raw IP logs. Only a daily salted SHA-256 hash is used for basic rate limiting, and city coordinates are rounded to 0.1° (~11 km).",
  },
  {
    q: "Should I still answer if I never use AI?",
    a: "Especially then. Most AI surveys only poll tech bubbles and inflate adoption numbers. Choosing “Never” and picking why (or skipping details) directly shapes the real ground-level picture.",
  },
  {
    q: "Where do the initial numbers and 12-month history come from?",
    a: "To avoid an empty map on day one, the initial baseline and 12-month “World then & now” timeline are calibrated from public 2024-2026 global studies (Ipsos, Pew Research, Microsoft) and gradually blended with organic answers. The recent check-ins ticker shows only real anonymous answers.",
  },
  {
    q: "Why are some countries uncolored on the map?",
    a: "Countries and cities stay in a “Low data” uncolored state (while still showing live city pins and exact counts) until they reach minimum sample thresholds, preventing a handful of votes from skewing rankings.",
  },
  {
    q: "Can I change my answer later?",
    a: "Yes. Your browser stores an anonymous random token in localStorage (hashed server-side), so reopening the check-in lets you update your answer idempotently without creating duplicate votes.",
  },
];

const HOWS_AI_GOING_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "How’s AI Going?",
      url: LIVE_APP_URL,
      mainEntityOfPage: "https://sponom.dev/hows-ai-going/",
      description: DESCRIPTION,
      image: "https://sponom.dev/hows-ai-going-og.png",
      applicationCategory: "ReferenceApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      inLanguage: ["en", "ru", "es", "pt-BR", "ja", "ko", "de"],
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

export default function HowsAiGoingLanding({ locale }: { locale: Locale }) {
  return (
    <div
      className={`ha-page relative isolate min-h-dvh overflow-x-clip scheme-dark font-ha-sans text-ha-label ${body.variable}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(HOWS_AI_GOING_JSON_LD).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      {/* Radar night sky backdrop + subtle cartographic meridians */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-ha-base after:content-[''] after:absolute after:inset-0 after:bg-[radial-gradient(ellipse_80%_60%_at_20%_-5%,rgb(6_182_212_/_0.14),transparent_65%),radial-gradient(ellipse_65%_55%_at_88%_18%,rgb(16_185_129_/_0.1),transparent_65%),radial-gradient(ellipse_75%_65%_at_50%_100%,rgb(99_102_241_/_0.08),transparent_70%)]"
      >
        <svg
          className="-top-[10vw] -right-[12vw] absolute w-[54vw] text-ha-sky opacity-[0.05] overflow-visible"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth={0.5}
        >
          <circle cx="50" cy="50" r="42" />
          <ellipse cx="50" cy="50" rx="20" ry="42" />
          <path d="M8 50H92" />
          <path d="M16 30C28 36 39 38 50 38C61 38 72 36 84 30" />
          <path d="M16 70C28 64 39 62 50 62C61 62 72 64 84 70" />
        </svg>
        <svg
          className="bottom-[8vh] -left-[10vw] absolute w-[36vw] text-ha-emerald opacity-[0.045] overflow-visible rotate-[-14deg]"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth={0.5}
        >
          <circle cx="50" cy="50" r="40" />
          <path d="M10 50H90M50 10V90" />
          <circle cx="50" cy="50" r="24" strokeDasharray="3 3" />
        </svg>
      </div>

      {/* Sticky frosted header */}
      <div className="ha-sticky-header sticky top-0 z-20">
        <header className="max-w-6xl mx-auto px-6 py-3 sm:py-4 flex items-center justify-between gap-6">
          <span className="flex items-center gap-3 ha-display text-[1.25rem] sm:text-[1.5rem] tracking-tight">
            <Image
              src="/hows-ai-going-icon.png"
              alt=""
              width={40}
              height={40}
              className="rounded-[10px]"
              priority
            />
            How’s AI Going?
          </span>
          <nav className="flex items-center gap-5 sm:gap-7 text-[0.8125rem] text-ha-label-2">
            <a
              href="#faq"
              className="hidden sm:inline hover:text-ha-label transition-colors"
            >
              FAQ
            </a>
            <Link
              href={localePath(locale)}
              className="hidden sm:inline hover:text-ha-label transition-colors"
            >
              Other projects
            </Link>
            <Cta href={LIVE_APP_URL} size="sm">
              Open the map
              <span aria-hidden>→</span>
            </Cta>
          </nav>
        </header>
      </div>

      <main className="relative z-1">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 pt-12 sm:pt-24 pb-16 sm:pb-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="ha-display text-[2.45rem] sm:text-[3.5rem] lg:text-[4rem] mb-7 max-w-[14ch]">
              How is the world really using AI?
            </h1>
            <p className="ha-lede max-w-md mb-9">
              Between the hype and the doom, here&rsquo;s the ground-level
              picture: an anonymous live map of how everyday people use AI
              across work, study, and daily life, or why they skip it.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Cta href={LIVE_APP_URL}>
                Open the live map
                <span aria-hidden>→</span>
              </Cta>
              <span className="text-sm text-ha-label-2">
                Free · No sign-up · 5-second check-in · 7 languages
              </span>
            </div>
          </div>

          {/* Signature product artifact: the 4-tier Viridis spectrum */}
          <figure className="p-5 sm:p-6 rounded-[22px] border border-white/10 bg-ha-surface/80 backdrop-blur-xl shadow-[0_24px_60px_-24px_rgb(0_0_0_/_0.7)]">
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-ha-emerald/12 border border-ha-emerald/30 text-[0.6875rem] font-semibold tracking-wider uppercase text-ha-emerald">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-ha-emerald opacity-75 animate-[ha-pulse_2.4s_cubic-bezier(0,0.2,0.8,1)_infinite] motion-reduce:animate-none" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-ha-emerald" />
                </span>
                LIVE
              </span>
              <span className="text-xs text-ha-label-2">
                4 everyday tiers · Viridis scale
              </span>
            </div>

            <div className="grid gap-2.5">
              {VERDICTS.map((v) => (
                <div
                  key={v.tier}
                  className="p-3.5 rounded-2xl border border-white/8 bg-ha-elevated/65"
                >
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <span className="font-semibold text-[0.9375rem] text-ha-label">
                      {v.title}
                    </span>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: v.color }}
                    >
                      {v.tier}
                    </span>
                  </div>
                  <p className="text-[0.8125rem] text-ha-label-2 mb-2.5">
                    {v.subtitle}
                  </p>
                  <div className="h-1.5 w-full rounded-full bg-white/6 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: v.width, backgroundColor: v.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/8 flex items-center justify-between gap-3 text-xs text-ha-label-2">
              <span>0%</span>
              <div
                aria-hidden
                className="h-1.5 flex-1 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #4f46e5 0%, #0891b2 34%, #10b981 67%, #eab308 100%)",
                }}
              />
              <span>100% use AI</span>
            </div>
            <figcaption className="mt-3 text-[0.8125rem] leading-relaxed text-ha-label-2">
              Both daily power users and proud holdouts count equally on the
              map.
            </figcaption>
          </figure>
        </section>

        {/* ── How it works ─────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-ha-hairline">
          <h2 className="ha-display text-3xl sm:text-4xl mb-12 max-w-xl">
            Five seconds in. One global picture out.
          </h2>
          <ol className="grid sm:grid-cols-3 gap-8 sm:gap-10">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="ha-eyebrow block mb-3">{s.n}</span>
                <h3 className="ha-display text-xl mb-2">{s.t}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ha-label-2">
                  {s.d}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── See it in action ─────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-ha-hairline">
          <div className="mb-12">
            <p className="ha-eyebrow mb-4">See it in action</p>
            <h2 className="ha-display text-3xl sm:text-4xl mb-6 max-w-3xl">
              Live map. 12-month history. Your verdict card.
            </h2>
            <p className="ha-lede max-w-lg">
              Filter by country, area, or everyday use case, then drag the split
              curtain to see how the world shifted over a year.
            </p>
          </div>
          <div>
            <DragRail className="flex gap-5 sm:gap-6 overflow-x-auto overscroll-x-contain pt-2 pb-6 scrollbar-thin scrollbar-thumb-white/15 scrollbar-track-transparent hover:scrollbar-thumb-white/30">
              {SCREENS.map((s) => (
                <figure
                  key={s.src}
                  className="shrink-0 w-[min(680px,calc(100vw-3rem))]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.src}
                    alt={s.caption}
                    width={1440}
                    height={810}
                    loading="lazy"
                    className="w-full h-auto rounded-2xl border border-white/10"
                  />
                  <figcaption className="mt-3 text-sm text-ha-label-2 leading-relaxed">
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </DragRail>
          </div>
        </section>

        {/* ── By design (Privacy & Calibration Ledger) ─────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-ha-hairline">
          <div className="max-w-2xl mb-12">
            <p className="ha-eyebrow mb-4">By design</p>
            <h2 className="ha-display text-3xl sm:text-4xl mb-5">
              Built to measure reality, not harvest profiles.
            </h2>
            <p className="ha-lede">
              Most numbers on AI come from corporate whitepapers or tech
              bubbles. Here, anyone can weigh in anonymously in seconds.
            </p>
          </div>
          <dl className="grid gap-2.5">
            {PRINCIPLES.map((p) => (
              <div
                key={p.badge}
                className="grid sm:grid-cols-[10.5rem_1fr] gap-x-4 gap-y-2 items-baseline px-5 py-4 rounded-[20px] border border-white/8 bg-ha-surface/75"
              >
                <span className="sm:row-start-1 sm:self-center text-[0.6875rem] font-bold tracking-widest text-ha-sky whitespace-nowrap">
                  {p.badge}
                </span>
                <dt className="ha-display text-lg text-ha-label">{p.title}</dt>
                <dd className="sm:col-start-2 text-[0.9375rem] leading-relaxed text-ha-label-2">
                  {p.why}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section
          id="faq"
          className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-ha-hairline scroll-mt-24"
        >
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <h2 className="ha-display text-3xl sm:text-4xl lg:sticky lg:top-10 lg:self-start">
              Questions people ask.
            </h2>
            <div>
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group border-b border-ha-hairline first:border-t first:border-ha-hairline"
                >
                  <summary className="flex items-baseline justify-between gap-6 py-5 cursor-pointer list-none ha-display text-lg font-medium hover:text-ha-sky transition-colors [&::-webkit-details-marker]:hidden after:content-['+'] after:shrink-0 after:text-xl after:leading-none after:text-ha-label-2 after:transition-transform group-open:after:rotate-45">
                    {f.q}
                  </summary>
                  <p className="pb-5 max-w-[56ch] leading-relaxed text-ha-label-2">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-1 max-w-6xl mx-auto px-6 py-12 sm:py-14 border-t border-ha-hairline text-sm text-ha-label-2">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <p className="ha-display text-xl text-ha-label mb-3">
              How’s AI Going?
            </p>
            <p className="max-w-xs leading-relaxed">
              An anonymous live world map of real-world AI usage (and
              non-usage).
            </p>
            <Cta href={LIVE_APP_URL} size="sm" className="mt-5">
              Open howsaigoing.org
              <span aria-hidden>→</span>
            </Cta>
          </div>
          <nav className="flex flex-col gap-3">
            <span className="ha-eyebrow text-[0.625rem]">Project</span>
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ha-label transition-colors"
            >
              Live Map
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ha-label transition-colors"
            >
              GitHub
            </a>
            <a
              href="mailto:sponom.dev@gmail.com"
              className="hover:text-ha-label transition-colors"
            >
              Contact
            </a>
          </nav>
          <nav className="flex flex-col gap-3">
            <span className="ha-eyebrow text-[0.625rem]">More</span>
            <a href="#faq" className="hover:text-ha-label transition-colors">
              FAQ
            </a>
            <Link
              href={localePath(locale)}
              className="hover:text-ha-label transition-colors"
            >
              Other projects
            </Link>
          </nav>
        </div>
        <p className="mt-12 pt-6 border-t border-white/6 text-[0.8125rem]">
          © {new Date().getFullYear()} Sponom Dev. No accounts, no personal data,
          no raw IP logs.
        </p>
      </footer>
    </div>
  );
}
