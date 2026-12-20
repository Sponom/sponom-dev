import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DragRail } from "./DragRail";
import { localePath, type Locale } from "@/lib/i18n/config";

/** The App Store listing; resolves once Apple releases 1.0. */
const APP_STORE_URL = "https://apps.apple.com/app/id6843672911";

const TITLE = "SugarZero - Quit Sugar Tracker & Craving SOS";
const DESCRIPTION =
  "A quit sugar app for iPhone. Ride out sugar cravings with a 60-second SOS, take one small step a day, track your sugar-free streak, money saved and the number for your goal, and keep your streak on tough days with Soft Slips. Private, no account.";

/** One English page served under every locale prefix; index only the bare one. */
export const quitSugarMetadata: Metadata = {
  icons: { icon: "/quit-sugar-icon.png" },
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "quit sugar app",
    "sugar free tracker",
    "stop sugar cravings",
    "no sugar challenge",
    "sugar detox",
  ],
  alternates: { canonical: "/quit-sugar" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://sponom.dev/quit-sugar",
    siteName: "sponom.dev",
    images: [{ url: "/quit-sugar-og.png", width: 1024, height: 1024 }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/quit-sugar-og.png"],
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

const STEPS = [
  {
    n: "01",
    t: "A craving hits",
    d: "Tap Craving SOS. Breathe with a 60-second timer and get one quick action, like a glass of cold water. The urge often eases.",
  },
  {
    n: "02",
    t: "A slip happens",
    d: "Had a dessert at dinner? Log a Soft Slip and its trigger. One Soft Slip every 7 days keeps your streak alive.",
  },
  {
    n: "03",
    t: "The days add up",
    d: "Take today's step, mark how it went in the evening check-in, watch money saved and your goal number grow, and unlock habit milestones.",
  },
];

/* The App Store screenshots themselves (en-US set from quit-sugar/scripts/
 * screenshots/out, downscaled by its render.sh), same frames, same order. */
const SCREENS = [
  { label: "Sugar-free, day by day.", src: "/quit-sugar/01-today.webp" },
  { label: "Beat a craving in 60 seconds.", src: "/quit-sugar/02-sos.webp" },
  { label: "Slipped? Your streak survives.", src: "/quit-sugar/03-log.webp" },
  { label: "Milestones worth waiting for.", src: "/quit-sugar/04-milestones.webp" },
  { label: "Pay once. Own forever.", src: "/quit-sugar/05-pro.webp" },
];

const MILESTONES = [
  { when: "12 hours", title: "Early Momentum" },
  { when: "Day 1", title: "First Full Day" },
  { when: "Day 3", title: "Hardest Part Done" },
  { when: "Day 7", title: "First Week Done" },
  { when: "Day 14", title: "Steadier Days" },
  { when: "Day 30", title: "Fresh Taste" },
  { when: "Day 90", title: "Sugar-Free Normal" },
  { when: "1 year", title: "Full Year Sugar-Free" },
];

const FEATURES = [
  {
    badge: "CRAVING SOS",
    title: "A 60-second SOS for sudden cravings",
    why: "Guided breathing and a quick action to help you wait out a sudden craving. Each one you get through counts as a win.",
  },
  {
    badge: "SOFT SLIP",
    title: "One dessert doesn’t erase your progress",
    why: "Log a slip honestly and keep your streak, once every 7 days. Only a Full Reset you choose sends it back to Day 0.",
  },
  {
    badge: "YOUR GOAL",
    title: "Numbers that match your goal",
    why: "Home shows money saved plus the number for your main goal: kcal of sugar skipped, SOS wins, or days without cravings. Milestone and share cards show it too.",
  },
  {
    badge: "DAILY STEP",
    title: "A 14-day plan, then a 30-day hidden-sugar course",
    why: "One step a day, opened like a story with its own picture: what to do in the first two weeks, then where added sugar hides in labels, drinks, sauces, and snacks. Mark how each step went in the evening check-in. Tips are general, with a short safety note.",
  },
  {
    badge: "DAY SUMMARY",
    title: "See when sugar calls",
    why: "Note your mood and how strong the sugar cravings were in a few taps. The Journal calendar shows your progress or your wellbeing by day, with the triggers that come up most, like stress, boredom, or tiredness.",
  },
  {
    badge: "WIDGETS",
    title: "Your streak on the Home and Lock Screen",
    why: "Widgets show your sugar-free day and money saved; the medium one adds a 3-week calendar. The SOS button on the widget opens the 60-second timer in one tap.",
  },
  {
    badge: "100% PRIVATE",
    title: "No account, your logs stay on your phone",
    why: "Your streak, logs, and answers stay on your device. No sign-up. Anonymous usage stats contain nothing you log, and you can turn them off in Settings.",
  },
  {
    badge: "20 LANGUAGES",
    title: "Light & dark, gentle local reminders",
    why: "An optional daily reminder before your peak craving time, scheduled on your phone.",
  },
];

const FAQ = [
  {
    q: "What does the SugarZero app do?",
    a: "It helps you stop added sugar one day at a time. You get a live sugar-free streak, money saved and a number for your goal, a 60-second Craving SOS, Soft Slips that keep your streak, one step a day with a 14-day plan and a 30-day hidden-sugar course, a day summary with mood and sugar cravings, habit milestones, and Home and Lock Screen widgets.",
  },
  {
    q: "Does one slip reset my streak?",
    a: "No. Log it as a Soft Slip: the day is marked in your calendar and your streak keeps going. You get one Soft Slip every 7 days. Only a Full Reset, which you choose yourself, restarts the timer.",
  },
  {
    q: "How are money and sugar cubes saved counted?",
    a: "From your own answers about how often you have sweets and how much you spend on them each week. One sugar cube counts as 4 g of sugar.",
  },
  {
    q: "Is my data private?",
    a: "Yes. There is no account. Your streak, logs, and answers are stored on your iPhone. The app sends anonymous usage events with no user ID and nothing you log; you can turn them off in Settings. Purchases go through Apple and RevenueCat, our purchase provider.",
  },
  {
    q: "How much does it cost?",
    a: "Try every feature free for 3 days with no card required. Unlock SugarZero Pro forever with a single one-time Lifetime purchase ($19.99 in the US). No subscriptions, nothing renews. Prices may differ in your country.",
  },
  {
    q: "Is SugarZero medical advice?",
    a: "No. SugarZero is a personal habit tracker for wellness. It does not give medical advice, diagnosis, or treatment. Tips are general: mind allergies, and if you have diabetes, are pregnant, or have a health condition, talk to your doctor before changing your diet.",
  },
];

const QUIT_SUGAR_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "SugarZero",
      url: "https://sponom.dev/quit-sugar/",
      downloadUrl: APP_STORE_URL,
      description: DESCRIPTION,
      image: "https://sponom.dev/quit-sugar-og.png",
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

export default function QuitSugarLanding({ locale }: { locale: Locale }) {
  return (
    <div className="qs-page relative isolate min-h-dvh overflow-x-clip scheme-light font-qs-body text-qs-label">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(QUIT_SUGAR_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      {/* Porcelain-blue backdrop */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 pointer-events-none bg-linear-to-b from-qs-base-2 to-qs-base"
      />

      {/* Sticky frosted header */}
      <div className="qs-sticky-header sticky top-0 z-20">
        <header className="max-w-6xl mx-auto px-6 py-3 sm:py-4 flex items-center justify-between gap-6">
          <span className="flex items-center gap-3 qs-display text-[1.35rem] sm:text-[1.6rem]">
            <Image
              src="/quit-sugar-icon.png"
              alt=""
              width={40}
              height={40}
              className="rounded-[10px] ring-1 ring-black/6"
              priority
            />
            SugarZero
          </span>
          <nav className="flex items-center gap-5 sm:gap-7 text-[0.8125rem] text-qs-label-2">
            <a
              href="#faq"
              className="hidden sm:inline hover:text-qs-label transition-colors"
            >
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-qs-accent text-white text-[0.8125rem] font-semibold no-underline hover:brightness-110 hover:-translate-y-px transition-all [&>svg]:w-[13px] [&>svg]:h-[15px]"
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
            <p className="qs-eyebrow mb-5">Quit sugar app for iPhone</p>
            <h1 className="qs-display text-[2.45rem] sm:text-[3.5rem] lg:text-[4rem] mb-7 max-w-[14ch]">
              Quit sugar. A 60‑second SOS for cravings.
            </h1>
            <p className="qs-lede max-w-md mb-9">
              A sugar-free tracker that helps you wait out cravings, keeps your
              streak on tough days, gives you one small step a day, and shows
              every day and dollar you saved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <AppStoreBadge />
              <span className="text-sm text-qs-label-2">
                100% private · No account · 20 languages
              </span>
            </div>
          </div>

          {/* Signature product artifact: the Today screen, as in the app */}
          <figure className="p-6 rounded-[24px] border border-qs-border bg-qs-surface shadow-[0_24px_60px_-30px_rgb(29_78_216_/_0.3)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="qs-display text-4xl">Day 6</p>
                <p className="mt-1 text-sm text-qs-label-2 tabular-nums">
                  5d 14h 22m sugar-free
                </p>
              </div>
              <span className="shrink-0 px-4 py-2 rounded-full border-2 border-qs-accent text-qs-accent font-semibold">
                Check in
              </span>
            </div>
            <div className="mt-5 p-4 rounded-2xl border border-qs-border">
              <div className="flex justify-between text-[0.6875rem] font-bold tracking-widest">
                <span className="text-qs-label-2">NEXT MILESTONE</span>
                <span className="text-qs-accent tabular-nums">34h to unlock</span>
              </div>
              <p className="mt-1.5 font-semibold">Day 7 · First Week Done</p>
              <div className="mt-3 h-1.5 rounded-full bg-qs-accent-soft">
                <div className="h-full w-[65%] rounded-full bg-qs-accent" />
              </div>
            </div>
            <div className="mt-3 p-4 rounded-2xl border border-qs-border">
              <p className="text-[0.6875rem] font-bold tracking-widest text-qs-label-2">
                YOUR GOAL
              </p>
              <p className="mt-1 font-semibold">Stop Cravings</p>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                {[
                  ["$28", "Saved so far"],
                  ["3", "SOS wins"],
                ].map(([v, l]) => (
                  <div key={l} className="p-3 rounded-2xl bg-qs-base text-center">
                    <p className="qs-display text-xl tabular-nums">{v}</p>
                    <p className="text-xs text-qs-label-2">{l}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[0.6875rem] font-bold tracking-widest text-qs-accent">
                14-DAY PLAN · 6/14
              </p>
              <p className="mt-1 font-semibold">Use Smart Swaps, not guilt</p>
            </div>
            <div className="mt-3 py-3 rounded-full bg-qs-sos text-white text-center">
              <p className="font-semibold">Craving SOS</p>
              <p className="text-xs opacity-90">Won’t affect your streak</p>
            </div>
            <div className="mt-2.5 py-3 rounded-full border border-qs-border text-center font-semibold">
              Log a Soft Slip ›
            </div>
            <figcaption className="mt-4 pt-3 border-t border-qs-border text-[0.8125rem] leading-relaxed text-qs-label-2 text-center">
              Your Today screen. A slip doesn’t break the streak.
            </figcaption>
          </figure>
        </section>

        {/* ── How it works ─────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border">
          <h2 className="qs-display text-3xl sm:text-4xl mb-12 max-w-xl">
            Built for the moments you usually give in.
          </h2>
          <ol className="grid sm:grid-cols-3 gap-8 sm:gap-10">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="qs-eyebrow block mb-3">{s.n}</span>
                <h3 className="qs-display text-xl mb-2">{s.t}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-qs-label-2">
                  {s.d}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── See it in action ─────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border">
          <div className="mb-12">
            <p className="qs-eyebrow mb-4">See it in action</p>
            <h2 className="qs-display text-3xl sm:text-4xl mb-6 max-w-3xl">
              Your streak, your SOS, your log.
            </h2>
            <p className="qs-lede max-w-lg">
              Three tabs and one red button. Everything you need on the day a
              craving hits.
            </p>
          </div>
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

        {/* ── Milestones ───────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border">
          <div className="max-w-2xl mb-12">
            <p className="qs-eyebrow mb-4">Habit milestones</p>
            <h2 className="qs-display text-3xl sm:text-4xl mb-5">
              From the first 12 hours to a full year.
            </h2>
            <p className="qs-lede">
              Each milestone unlocks as your sugar-free timer runs. For personal
              habit tracking only; individual experiences vary.
            </p>
          </div>
          <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {MILESTONES.map((m) => (
              <li
                key={m.when}
                className="px-5 py-4 rounded-[20px] border border-qs-border bg-qs-surface"
              >
                <span className="block text-[0.6875rem] font-bold tracking-widest text-qs-accent uppercase mb-1.5">
                  {m.when}
                </span>
                <span className="qs-display text-lg">{m.title}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Features ─────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-14 sm:py-20 border-t border-qs-border">
          <div className="max-w-2xl mb-12">
            <p className="qs-eyebrow mb-4">What you get</p>
            <h2 className="qs-display text-3xl sm:text-4xl mb-5">
              Less willpower. More tools.
            </h2>
            <p className="qs-lede">
              All-or-nothing diets fail on the first cookie. SugarZero plans
              for the hard moments instead.
            </p>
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
                  <p className="pb-5 max-w-[56ch] leading-relaxed text-qs-label-2">
                    {f.a}
                  </p>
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
              SugarZero
            </p>
            <p className="max-w-xs leading-relaxed">
              Break free from added sugar, one day at a time. A personal habit
              tracker; not medical advice.
            </p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <AppStoreBadge />
              <a
                href="https://apptierlist.com/apps/sugarzero-quit-sugar-detox-6843672911/?from=badge"
                className="inline-block hover:opacity-80 transition-opacity"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://apptierlist.com/badge/sugarzero-quit-sugar-detox-6843672911.svg?style=rank&theme=dark&k=atl-tjtbia"
                  alt="SugarZero: Quit Sugar Detox on AppTierList"
                  height={32}
                  style={{ width: "auto", height: "32px", maxWidth: "none" }}
                />
              </a>
            </div>
          </div>
          <nav className="flex flex-col gap-3">
            <span className="qs-eyebrow text-[0.625rem]">Legal</span>
            <Link
              href="/quit-sugar/privacy/"
              className="hover:text-qs-label transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/quit-sugar/terms/"
              className="hover:text-qs-label transition-colors"
            >
              Terms
            </Link>
            <a
              href="mailto:sponom.dev@gmail.com?subject=Quit%20Sugar"
              className="hover:text-qs-label transition-colors"
            >
              Contact
            </a>
          </nav>
          <nav className="flex flex-col gap-3">
            <span className="qs-eyebrow text-[0.625rem]">More</span>
            <a href="#faq" className="hover:text-qs-label transition-colors">
              FAQ
            </a>
            <Link
              href={localePath(locale)}
              className="hover:text-qs-label transition-colors"
            >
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
