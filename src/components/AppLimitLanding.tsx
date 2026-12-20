import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DragRail } from "./DragRail";
import { localePath, type Locale } from "@/lib/i18n/config";

/** The App Store listing; resolves once Apple releases 1.0. */
const APP_STORE_URL = "https://apps.apple.com/app/id6772326920";

const TITLE = "App Limit - Screen Time Control & App Blocker";
const DESCRIPTION =
  "Limit how often you open each app on iPhone. A short pause before opening, Block Now and schedules help you scroll less. No account, no guilt.";

/** One English page served under every locale prefix; index only the bare one. */
export const appLimitMetadata: Metadata = {
  icons: { icon: "/app-limit-icon.png" },
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "screen time control",
    "app limit",
    "app blocker",
    "stop scrolling",
    "social media blocker",
  ],
  alternates: { canonical: "/app-limit" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://sponom.dev/app-limit",
    siteName: "sponom.dev",
    images: [{ url: "/app-limit-og.png", width: 1024, height: 1024 }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/app-limit-og.png"],
  },
};

function AppleMark() {
  return (
    <svg width="17" height="20" viewBox="0 0 17 20" fill="currentColor" aria-hidden>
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

/** The app's «pause mark»: a dark and an apricot bar, as on the icon. */
function PauseMark({ second = "bg-(--color-al-signal)" }: { second?: string }) {
  return (
    <span aria-hidden className="inline-flex gap-[0.18em] h-[0.9em] align-[-0.08em]">
      <span className="w-[0.26em] rounded-full bg-qs-label" />
      <span className={`w-[0.26em] rounded-full ${second}`} />
    </span>
  );
}

/* The App Store screenshots themselves (en-US set from screenwise/scripts/
 * screenshots/out, downscaled to half), same frames, same order. */
const SCREENS = [
  { label: "Block apps in one tap.", src: "/app-limit/01-home.webp" },
  { label: "Pause before you scroll.", src: "/app-limit/02-shield.webp" },
  { label: "Phone-free hours on repeat.", src: "/app-limit/03-schedules.webp" },
  { label: "See where your time goes.", src: "/app-limit/04-screentime.webp" },
  { label: "No easy way out.", src: "/app-limit/05-strict.webp" },
];

const STEPS = [
  {
    n: "01",
    t: "Pick an app",
    d: "Choose how many times a day you can open it and for how long.",
  },
  {
    n: "02",
    t: "Open it",
    d: "A screen shows how many opens are left. Want more? Wait through a short pause first, or close it and move on.",
  },
  {
    n: "03",
    t: "Need a break",
    d: "Tap Block Now, or set a schedule for sleep, work or dinner.",
  },
];

const FEATURES = [
  {
    badge: "APP LIMITS",
    title: "Opens per day and minutes per open",
    why: "Set both for each app that takes your time.",
  },
  {
    badge: "PAUSE",
    title: "A few seconds before you open",
    why: "A short pause to decide if you really want in.",
  },
  {
    badge: "BLOCK NOW",
    title: "Block all apps or chosen ones",
    why: "From 5 minutes to 7 days, in one tap.",
  },
  {
    badge: "SCHEDULES",
    title: "Phone-free hours on repeat",
    why: "For sleep, work or dinner. Start from a ready idea and change anything.",
  },
  {
    badge: "STRICTNESS",
    title: "Normal, Delay or Strict",
    why: "Normal applies changes at once. Delay makes every loosening wait 24 hours. Strict keeps your limits on until the end, and only a code from someone you trust ends it early.",
  },
  {
    badge: "SCREEN TIME",
    title: "Today’s total and your top apps",
    why: "Weekly insights for bedtime, morning and your peak hour, plus the time you blocked today, with your record.",
  },
  {
    badge: "100% PRIVATE",
    title: "No account, your data stays on your phone",
    why: "Your limits, schedules and stats stay on your device. Anonymous usage analytics help us improve the app, and you can turn them off.",
  },
];

const FAQ = [
  {
    q: "What does App Limit do?",
    a: "It limits how often you open the apps that take your time. You set opens per day and minutes per open for each app, block apps on demand with Block Now, and plan phone-free hours with schedules.",
  },
  {
    q: "What happens when I run out of opens?",
    a: "You can wait through a short pause and open the app anyway, or close it and move on. With the Strict level, your limits stay on until the end.",
  },
  {
    q: "Why does the app ask for Screen Time access?",
    a: "App Limit uses Apple’s Screen Time API to block apps and show your screen time. Apple gives the app only hidden tokens for the apps you pick, not their names, and your screen time stays on your device.",
  },
  {
    q: "Is my data private?",
    a: "Yes. There is no account and no sign-in. Your limits, schedules and stats stay on your iPhone. The app sends anonymous usage events with no user ID; you can turn them off in Settings. Purchases go through Apple and RevenueCat, our subscription provider.",
  },
  {
    q: "How much does it cost?",
    a: "Free: 2 app limits, 1 schedule, Block Now, the Normal and Delay levels, the Bedtime insight and the last 3 days of screen time. Pro: up to 10 app limits and 10 schedules, the Strict level, the Morning and Peak hour insights, and screen time history older than 3 days. Pro is $4.99 a month or $29.99 a year, and the yearly plan starts with a 7-day free trial. Prices may differ in your country.",
  },
];

const APP_LIMIT_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "App Limit",
      url: "https://sponom.dev/app-limit/",
      downloadUrl: APP_STORE_URL,
      description: DESCRIPTION,
      image: "https://sponom.dev/app-limit-og.png",
      operatingSystem: "iOS",
      applicationCategory: "ProductivityApplication",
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
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function AppLimitLanding({ locale }: { locale: Locale }) {
  return (
    <div className="qs-page al-page relative isolate min-h-dvh overflow-x-clip scheme-light font-qs-body text-qs-label">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(APP_LIMIT_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      {/* Flat oat ground, as in the app */}
      <div aria-hidden className="fixed inset-0 z-0 pointer-events-none bg-qs-base" />

      <div className="qs-sticky-header sticky top-0 z-20">
        <header className="max-w-6xl mx-auto px-6 py-3 sm:py-4 flex items-center justify-between gap-6">
          <span className="flex items-center gap-3 qs-display text-[1.35rem] sm:text-[1.6rem]">
            <Image
              src="/app-limit-icon.png"
              alt=""
              width={40}
              height={40}
              className="rounded-[10px] ring-1 ring-black/6"
              priority
            />
            App Limit
          </span>
          <nav className="flex items-center gap-5 sm:gap-7 text-[0.8125rem] text-qs-label-2">
            <a href="#faq" className="hidden sm:inline hover:text-qs-label transition-colors">
              FAQ
            </a>
            <Link
              href={localePath(locale)}
              className="hidden sm:inline hover:text-qs-label transition-colors"
            >
              Other projects
            </Link>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-(--color-al-hero) text-(--color-al-on-hero) text-[0.8125rem] font-semibold no-underline hover:brightness-125 hover:-translate-y-px transition-all [&>svg]:w-[13px] [&>svg]:h-[15px]"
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
            <p className="qs-eyebrow mb-5">Screen time control for iPhone</p>
            <h1 className="qs-display text-[2.45rem] sm:text-[3.5rem] lg:text-[4rem] mb-7 max-w-[14ch]">
              Limit the apps that take your time.
            </h1>
            <p className="qs-lede max-w-md mb-9">
              Set how many times a day you can open each app. A short pause,
              Block Now and schedules help you scroll less, with no account and
              no guilt.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <AppStoreBadge />
              <span className="text-sm text-qs-label-2">100% private · No account</span>
            </div>
          </div>

          {/* Signature product artifact: Block Now and an app limit, as on Home */}
          <figure className="grid gap-3">
            <div className="p-6 rounded-[26px] bg-(--color-al-hero) text-(--color-al-on-hero)">
              <p className="text-sm opacity-65">Blocked today</p>
              <p className="mt-1 text-5xl font-semibold tabular-nums">1h 40m</p>
              <span className="mt-6 flex items-center justify-center gap-2.5 py-3.5 rounded-full bg-(--color-al-signal) text-qs-label font-semibold">
                <PauseMark second="bg-qs-label" />
                Block Now
              </span>
            </div>
            <div className="p-5 rounded-[26px] border border-qs-border bg-qs-surface">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-semibold">Social app</p>
                <p className="text-sm text-qs-label-2 tabular-nums">3 of 5 opens left</p>
              </div>
              <div className="mt-4 grid grid-cols-5 gap-1.5">
                {[true, true, false, false, false].map((used, i) => (
                  <span
                    key={i}
                    className={`h-2 rounded-full ${used ? "bg-qs-label" : "bg-qs-accent-soft"}`}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-qs-label-2">10 minutes per open</p>
            </div>
            <figcaption className="pt-1 text-[0.8125rem] leading-relaxed text-qs-label-2 text-center">
              Your Home screen. Every open counts.
            </figcaption>
          </figure>
        </section>

        {/* ── How it works ─────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border">
          <h2 className="qs-display text-3xl sm:text-4xl mb-12 max-w-xl">
            A limit you can keep.
          </h2>
          <ol className="grid sm:grid-cols-3 gap-8 sm:gap-10">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="qs-eyebrow block mb-3">{s.n}</span>
                <h3 className="qs-display text-xl mb-2">{s.t}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-qs-label-2">{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── See it in action ─────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border">
          <p className="qs-eyebrow mb-4">See it in action</p>
          <h2 className="qs-display text-3xl sm:text-4xl mb-12 max-w-xl">
            Limits, schedules and Strict Mode.
          </h2>
          <DragRail className="flex gap-4 sm:gap-6 overflow-x-auto overscroll-x-contain pt-2 pb-6 scrollbar-thin scrollbar-thumb-black/15 scrollbar-track-transparent hover:scrollbar-thumb-black/30">
            {SCREENS.map((s) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.src}
                src={s.src}
                alt={s.label}
                width={645}
                height={1398}
                loading="lazy"
                className="shrink-0 w-[min(300px,calc(100vw-6rem))] h-auto rounded-2xl"
              />
            ))}
          </DragRail>
        </section>

        {/* ── Features ─────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border">
          <div className="max-w-2xl mb-12">
            <p className="qs-eyebrow mb-4">What you get</p>
            <h2 className="qs-display text-3xl sm:text-4xl mb-5">Less scrolling. No guilt.</h2>
          </div>
          <dl className="grid gap-2.5">
            {FEATURES.map((p) => (
              <div
                key={p.badge}
                className="grid sm:grid-cols-[10rem_1fr] gap-x-4 gap-y-2 items-baseline px-5 py-4 rounded-[20px] border border-qs-border bg-qs-surface"
              >
                <span className="sm:row-start-1 sm:self-center text-[0.6875rem] font-bold tracking-widest text-qs-accent whitespace-nowrap">
                  {p.badge}
                </span>
                <dt className="qs-display text-lg text-qs-label">{p.title}</dt>
                <dd className="sm:col-start-2 text-[0.9375rem] leading-relaxed text-qs-label-2">
                  {p.why}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────────── */}
        <section
          id="faq"
          className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border scroll-mt-24"
        >
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
            <h2 className="qs-display text-3xl sm:text-4xl lg:sticky lg:top-10 lg:self-start">
              Questions people ask.
            </h2>
            <div>
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group border-b border-qs-border first:border-t first:border-qs-border"
                >
                  <summary className="flex items-baseline justify-between gap-6 py-5 cursor-pointer list-none qs-display text-lg hover:text-qs-accent transition-colors [&::-webkit-details-marker]:hidden after:content-['+'] after:shrink-0 after:text-xl after:leading-none after:text-qs-label-2 after:transition-transform group-open:after:rotate-45">
                    {f.q}
                  </summary>
                  <p className="pb-5 max-w-[56ch] leading-relaxed text-qs-label-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-1 max-w-6xl mx-auto px-6 py-12 sm:py-14 border-t border-qs-border text-sm text-qs-label-2">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-1">
            <p className="qs-display text-xl text-qs-label mb-3">
              <PauseMark /> App Limit
            </p>
            <p className="max-w-xs leading-relaxed">
              Limit the apps that take your time, and keep it without guilt.
            </p>
            <AppStoreBadge className="mt-5" />
          </div>
          <nav className="flex flex-col gap-3">
            <span className="qs-eyebrow text-[0.625rem]">Legal</span>
            <Link href="/app-limit/privacy/" className="hover:text-qs-label transition-colors">
              Privacy
            </Link>
            <Link href="/app-limit/terms/" className="hover:text-qs-label transition-colors">
              Terms
            </Link>
            <Link href="/app-limit/support/" className="hover:text-qs-label transition-colors">
              Support
            </Link>
          </nav>
          <nav className="flex flex-col gap-3">
            <span className="qs-eyebrow text-[0.625rem]">More</span>
            <a href="#faq" className="hover:text-qs-label transition-colors">
              FAQ
            </a>
            <Link href={localePath(locale)} className="hover:text-qs-label transition-colors">
              Other projects
            </Link>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-qs-label transition-colors"
            >
              App Store
            </a>
          </nav>
        </div>
        <p className="mt-12 pt-6 border-t border-qs-border text-[0.8125rem]">
          © {new Date().getFullYear()} Sponom Dev. No account, no backend, your
          data stays on your iPhone.
        </p>
      </footer>
    </div>
  );
}
