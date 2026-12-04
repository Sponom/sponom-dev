import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AiEnablementStages from "./AiEnablementStages";

const EMAIL = "sponom.dev@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Shipped: AI setup for our team")}`;
const LINKEDIN = "https://www.linkedin.com/in/sponom";
const X_URL = "https://x.com/sponomdev";
const PAPER_URL = "https://fion.ac/jellyfish.pdf";
const SDLC_URL =
  "https://claude.com/resources/articles/the-ai-native-sdlc-playbook";
const DATA_URL = "https://code.claude.com/docs/en/data-usage";

const TITLE =
  "Claude Code consulting and rollout for engineering teams | Shipped";
const DESCRIPTION =
  "Your team writes more code with AI, but pull requests wait in review and features ship no faster. Shipped audits, sets up and supports Claude Code across your whole development process.";

export const aiEnablementMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Claude Code consulting",
    "Claude Code rollout",
    "AI coding adoption",
    "AI code review",
    "code review bottleneck",
    "AI-native SDLC",
    "developer productivity",
    "AI for engineering teams",
  ],
  alternates: { canonical: "/shipped" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://sponom.dev/shipped",
    siteName: "Shipped",
    images: [
      {
        url: "/shipped-og.png",
        width: 1200,
        height: 630,
        alt: "Shipped: your team got AI, now get the work shipped",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/shipped-og.png"],
  },
};

/* SVG attributes do not resolve CSS variables, so the diagram repeats the ae- tokens from globals.css. */
const C = {
  flow: "#0c7268",
  choke: "#b8195a",
  ink: "#13201b",
  ink2: "#52615b",
  rule: "rgb(19 32 27 / 0.13)",
};

/* ---------- Icons ---------- */

function MailIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ShippedMark({ className = "w-7 h-7" }: { className?: string }) {
  /* A band that narrows and opens again: the review bottleneck, cleared. */
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill={C.ink} />
      <path
        d="M5 11 C11 11 12 14.5 16 14.5 C20 14.5 21 9 27 9 L27 23 C21 23 20 17.5 16 17.5 C12 17.5 11 21 5 21 Z"
        fill="#5fd3c2"
      />
    </svg>
  );
}

/* ---------- Buttons: each channel looks like itself ---------- */

function EmailButton({ onDark = false }: { onDark?: boolean }) {
  return (
    <a
      href={MAILTO}
      className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ae-flow ${
        onDark
          ? "bg-white text-ae-ink hover:bg-ae-flow-soft"
          : "bg-ae-ink text-white hover:bg-ae-flow"
      }`}
    >
      <MailIcon />
      Write me an email
    </a>
  );
}

function LinkedInButton() {
  return (
    <a
      href={LINKEDIN}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full font-medium bg-[#0a66c2] text-white hover:bg-[#004182] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a66c2]"
    >
      <LinkedInIcon />
      Message on LinkedIn
    </a>
  );
}

function XButton({ onDark = false }: { onDark?: boolean }) {
  return (
    <a
      href={X_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-4 py-3 rounded-full font-medium border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ae-flow ${
        onDark
          ? "border-white/40 text-white hover:border-white"
          : "border-ae-ink/20 hover:border-ae-ink"
      }`}
    >
      <XIcon />
      Follow on X
    </a>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-3 decoration-ae-ink/25 hover:decoration-ae-flow transition-colors"
    >
      {children}
    </a>
  );
}

/* ---------- Content ---------- */

const PAINS = [
  {
    stat: "17%",
    statLabel: "of developers say their company has a clear AI strategy",
    source: {
      name: "Atlassian via SD Times",
      href: "https://sdtimes.com/developer-experience/61556/",
    },
    title: "Everyone uses AI their own way",
    text: "One developer swears by it, another gave up. There are no shared rules, so results depend on who you ask.",
  },
  {
    stat: "+39%",
    statLabel: "review comments on each code change after AI agents",
    source: { name: "Harvard", href: PAPER_URL },
    title: "Pull requests pile up",
    text: "Your seniors spend their week reading AI-written code, and each change comes back with more comments.",
  },
  {
    stat: "43%",
    statLabel: "say AI coding has not paid off as they expected",
    source: {
      name: "Sonar",
      href: "https://www.sonarsource.com/blog/state-of-code-developer-survey-report-2027/",
    },
    title: "Nobody can say if it pays off",
    text: "You pay for seats and tokens. When someone asks what you got for it, there is no number to show.",
  },
];

const BIG_NUMBERS = [
  { value: "+44%", label: "more code written", isChoke: false },
  { value: "+56%", label: "longer wait from review to merge", isChoke: true },
  { value: "+14%", label: "more issues resolved", isChoke: false },
];

const SERVICES = [
  {
    name: "Talk it through",
    kind: "Consultation",
    text: "Tell me how your team works with AI today. I'll tell you honestly where it gets stuck and whether I can help.",
    details: ["By email"],
    price: null,
  },
  {
    name: "Health check",
    kind: "Audit",
    text: "I look at how work really moves through your team: from idea to merged code to release. You get the numbers and a short list of fixes.",
    details: [
      "About 1 week",
      "Baseline metrics from your repo",
      "Written report",
    ],
    price: null,
  },
  {
    name: "Setup sprint",
    kind: "Implementation",
    text: "I set up Claude Code across your whole process, work side by side with your developers on real tasks, and measure the result.",
    details: ["4 weeks", "Pair work on real tasks", "Before/after report"],
    price: "$3,000–$5,000 for the first teams",
    isMain: true,
  },
  {
    name: "Keep it sharp",
    kind: "Ongoing support",
    text: "Models and tools change every month. I keep your setup up to date and answer your team's questions.",
    details: ["Monthly", "Cancel any time"],
    price: "$1,000–$2,000 a month",
  },
];

const TOGETHER = [
  {
    title: "In your repo, with your people",
    text: "I work in your codebase, next to your developers. No slide decks.",
  },
  {
    title: "Numbers every week",
    text: "Time to merge, time to first review, merged pull requests per developer, from your own repo. You see the same numbers I see.",
  },
  {
    title: "Your team owns it",
    text: "I work closely with the developers who use AI the most, so the setup lives on when I leave.",
  },
];

const FAQ = [
  {
    q: "Our team uses Cursor or Copilot. Does this still work?",
    a: "Yes, partly. Written team rules, the planning flow and AI review in CI work with any tool. My deepest experience is with Claude Code, and I'll tell you where the difference matters.",
  },
  {
    q: "Do you need access to our customer data?",
    a: "No. I work in your code repository and your Claude account. Customer data stays where it is.",
  },
  {
    q: "Does Anthropic train on our code?",
    a: "Not on Team, Enterprise or API plans. Standard retention is 30 days, and zero data retention is available for qualified Enterprise accounts.",
    source: DATA_URL,
  },
  {
    q: "What do we have at the end?",
    a: "Rules, skills and checks in your repository, a team that knows how to change them, and a report that compares the numbers before and after.",
  },
  {
    q: "How big should the team be?",
    a: "It works best for product teams of about 10 to 100 developers: big enough to feel the review bottleneck, small enough to change the process in a month.",
  },
];

/* ---------- Diagram ---------- */

const FLOW_STAGES = [
  { name: "Plan", x: 70 },
  { name: "Design", x: 230 },
  { name: "Build", x: 390 },
  { name: "Test", x: 550 },
  { name: "Review & deploy", x: 710 },
  { name: "Shipped", x: 900 },
];

const FLOW_PATH =
  "M20,132 L70,132 C150,132 150,130 230,130 C310,130 310,88 390,88 C470,88 470,96 550,96 C630,96 630,137 710,137 C805,137 805,128 900,128 L980,128 " +
  "L980,172 L900,172 C805,172 805,163 710,163 C630,163 630,204 550,204 C470,204 470,212 390,212 C310,212 310,170 230,170 C150,170 150,168 70,168 L20,168 Z";

function FlowDiagram() {
  return (
    <figure className="hidden md:block rounded-3xl bg-ae-surface border border-ae-rule p-10">
      <svg
        viewBox="0 0 1000 250"
        className="w-full h-auto"
        role="img"
        aria-labelledby="ae-flow-title"
      >
        <title id="ae-flow-title">
          After teams adopted AI coding agents, code grew 44% at build, waits
          grew 56% at review, and resolved issues grew 14%.
        </title>
        <defs>
          <linearGradient id="ae-flow-fill" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={C.flow} stopOpacity="0.45" />
            <stop offset="0.38" stopColor={C.flow} stopOpacity="0.9" />
            <stop offset="0.6" stopColor={C.flow} stopOpacity="0.9" />
            <stop offset="0.69" stopColor={C.choke} />
            <stop offset="0.74" stopColor={C.choke} />
            <stop offset="0.84" stopColor={C.flow} stopOpacity="0.7" />
            <stop offset="1" stopColor={C.flow} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {FLOW_STAGES.map((s) => (
          <g key={s.name}>
            <line
              x1={s.x}
              x2={s.x}
              y1="34"
              y2="232"
              stroke={C.rule}
              strokeDasharray="3 4"
            />
            <text
              x={s.x}
              y="22"
              textAnchor="middle"
              fontSize="15"
              fontWeight="600"
              fill={C.ink}
            >
              {s.name}
            </text>
          </g>
        ))}
        <path d={FLOW_PATH} fill="url(#ae-flow-fill)" />
        <text
          x="710"
          y="80"
          textAnchor="middle"
          fontSize="15"
          fontWeight="600"
          fill={C.choke}
        >
          work waits here
        </text>
      </svg>
      <figcaption className="mt-4 text-sm text-ae-ink-2">
        The band shows how much work sits at each stage after a team starts
        using AI coding agents.
      </figcaption>
    </figure>
  );
}

/* Search engines read the offer from this; the FAQ doubles as FAQPage data. */
const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Shipped",
    url: "https://sponom.dev/shipped",
    description: DESCRIPTION,
    founder: {
      "@type": "Person",
      name: "Sergei Ponomarev",
      sameAs: [LINKEDIN, X_URL],
    },
    email: EMAIL,
    areaServed: "Worldwide",
    serviceType: [
      "Claude Code consulting",
      "AI coding rollout",
      "Engineering process audit",
      "AI code review setup",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

/* ---------- Page ---------- */

export default function AiEnablementLanding() {
  return (
    <div className="ae-page min-h-dvh bg-ae-base text-ae-ink font-ae-sans overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <header className="sticky top-0 z-20 bg-ae-base/85 backdrop-blur border-b border-ae-rule">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight"
          >
            <ShippedMark />
            Shipped
          </a>
          <nav
            aria-label="Page sections"
            className="hidden md:flex items-center gap-7 text-sm text-ae-ink-2"
          >
            <a href="#services" className="hover:text-ae-ink transition-colors">
              Services
            </a>
            <a href="#process" className="hover:text-ae-ink transition-colors">
              How it works
            </a>
            <a href="#faq" className="hover:text-ae-ink transition-colors">
              FAQ
            </a>
            <a href="#about" className="hover:text-ae-ink transition-colors">
              About
            </a>
          </nav>
          <a
            href={MAILTO}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ae-ink text-white text-sm font-medium hover:bg-ae-flow transition-colors"
          >
            <MailIcon className="w-4 h-4" />
            Get in touch
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 pt-14 sm:pt-24 pb-16 sm:pb-20">
          <p className="text-ae-flow font-medium mb-4">
            Claude Code consulting, rollout and support for engineering teams
          </p>
          <p className="inline-flex items-center gap-2 rounded-full bg-ae-flow-soft text-ae-flow text-sm font-medium px-3.5 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-ae-flow" aria-hidden />
            Taking 2 pilot teams for January
          </p>
          <h1 className="ae-display text-5xl sm:text-7xl max-w-4xl">
            Your team got AI. Now let&apos;s get the work shipped.
          </h1>
          <p className="mt-7 text-lg sm:text-xl text-ae-ink-2 max-w-2xl leading-relaxed">
            Your developers write more code with AI than ever, and pull requests
            wait longer for review. I help you turn that extra code into
            features your users actually get.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <EmailButton />
            <LinkedInButton />
          </div>
        </section>

        {/* Pains */}
        <section className="max-w-6xl mx-auto px-6 pb-20 sm:pb-28">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-8">
            Sound familiar?
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {PAINS.map((p) => (
              <div
                key={p.title}
                className="flex flex-col rounded-2xl bg-ae-surface border border-ae-rule p-6 sm:p-7"
              >
                <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-ae-ink-2 leading-relaxed mb-6">{p.text}</p>
                <div className="mt-auto pt-5 border-t border-ae-rule">
                  <p className="text-4xl font-bold tracking-tight tabular-nums">
                    {p.stat}
                  </p>
                  <p className="text-sm text-ae-ink-2 mt-1 leading-snug">
                    {p.statLabel}
                  </p>
                  <p className="text-xs text-ae-ink-2 mt-2">
                    Source:{" "}
                    <ExternalLink href={p.source.href}>
                      {p.source.name}
                    </ExternalLink>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research */}
        <section className="max-w-6xl mx-auto px-6 pb-20 sm:pb-28">
          <h2 className="ae-display text-4xl sm:text-6xl max-w-3xl mb-5">
            More code is not more product
          </h2>
          <p className="text-lg text-ae-ink-2 leading-relaxed max-w-2xl mb-12">
            Harvard researchers followed 720,542 people at 655 companies for a
            year after they started using AI coding agents (
            <ExternalLink href={PAPER_URL}>
              Chen and Stratton, 2026
            </ExternalLink>
            ):
          </p>
          <div className="grid sm:grid-cols-3 gap-8 sm:gap-6 mb-12">
            {BIG_NUMBERS.map((n) => (
              <div key={n.label}>
                <p
                  className={`ae-display text-7xl sm:text-8xl tabular-nums ${n.isChoke ? "text-ae-choke" : ""}`}
                >
                  {n.value}
                </p>
                <p className="text-lg mt-3">{n.label}</p>
              </div>
            ))}
          </div>
          <FlowDiagram />
          <p className="text-lg text-ae-ink-2 leading-relaxed max-w-2xl mt-10">
            Anthropic says the same in its own{" "}
            <ExternalLink href={SDLC_URL}>
              AI-native development playbook
            </ExternalLink>
            : the bottleneck moves to the steps before and after coding. That is
            where I work.
          </p>
        </section>

        {/* Services */}
        <section id="services" className="bg-ae-ink text-white scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
            <h2 className="ae-display text-4xl sm:text-5xl mb-4">
              What I can do for you
            </h2>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed mb-12">
              Start small with a conversation or a health check. Go all in with
              a setup sprint.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SERVICES.map((s) => (
                <article
                  key={s.name}
                  className={`flex flex-col rounded-2xl p-6 ${
                    s.isMain
                      ? "bg-white text-ae-ink lg:-my-3 lg:py-9 shadow-xl"
                      : "bg-white/[0.06] border border-white/10"
                  }`}
                >
                  <p
                    className={`text-sm font-medium mb-1 ${s.isMain ? "text-ae-flow" : "text-[#5fd3c2]"}`}
                  >
                    {s.kind}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight mb-3">
                    {s.name}
                  </h3>
                  <p
                    className={`leading-relaxed mb-5 ${s.isMain ? "text-ae-ink-2" : "text-white/70"}`}
                  >
                    {s.text}
                  </p>
                  <ul
                    className={`text-sm space-y-1.5 mb-6 ${s.isMain ? "text-ae-ink" : "text-white/85"}`}
                  >
                    {s.details.map((d) => (
                      <li key={d} className="flex gap-2">
                        <span
                          aria-hidden
                          className={
                            s.isMain ? "text-ae-flow" : "text-[#5fd3c2]"
                          }
                        >
                          ✓
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                  {s.price ? (
                    <p
                      className={`mt-auto font-semibold ${s.isMain ? "text-ae-ink" : "text-white"}`}
                    >
                      {s.price}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section
          id="process"
          className="max-w-6xl mx-auto px-6 py-20 sm:py-28 scroll-mt-16"
        >
          <h2 className="ae-display text-4xl sm:text-5xl max-w-3xl mb-4">
            The whole loop, not just coding
          </h2>
          <p className="text-lg text-ae-ink-2 max-w-2xl leading-relaxed mb-10">
            The setup follows the six stages of Anthropic&apos;s AI-native
            development playbook. Pick a stage.
          </p>
          <AiEnablementStages />

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="rounded-3xl bg-ae-flow-soft p-6 sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight mb-3">
                QA that reads the code
              </h3>
              <p className="leading-relaxed text-ae-ink/80">
                Every task gets a test plan: where to check, what to prepare,
                what else could break. It comes from the code, not the ticket,
                so the gaps between frontend and backend show up before your
                users find them.
              </p>
            </div>
            <div className="rounded-3xl bg-[#f6dde7] p-6 sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight mb-3">
                Support that lands in the right place
              </h3>
              <p className="leading-relaxed text-ae-ink/80">
                Each support request goes to the team that owns it, with a
                likely cause for QA and a plain answer for the customer.
                Customer data is masked before AI sees it, and the bot goes live
                only after a month of checks.
              </p>
            </div>
          </div>
        </section>

        {/* Working together */}
        <section className="bg-ae-surface border-y border-ae-rule">
          <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
            <h2 className="ae-display text-4xl sm:text-5xl max-w-3xl mb-12">
              How we work together
            </h2>
            <div className="grid md:grid-cols-3 gap-10">
              {TOGETHER.map((t) => (
                <div key={t.title}>
                  <h3 className="text-xl font-semibold mb-2">{t.title}</h3>
                  <p className="text-ae-ink-2 leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="max-w-6xl mx-auto px-6 py-20 sm:py-28 grid lg:grid-cols-[4fr_8fr] gap-10 lg:gap-14 scroll-mt-16"
        >
          <h2 className="ae-display text-4xl sm:text-5xl">
            Questions people ask
          </h2>
          <div className="divide-y divide-ae-rule border-y border-ae-rule">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex justify-between gap-6 cursor-pointer list-none text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-ae-flow text-2xl leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-ae-ink-2 leading-relaxed max-w-2xl">
                  {f.a}
                  {f.source ? (
                    <>
                      {" "}
                      <ExternalLink href={f.source}>Source</ExternalLink>.
                    </>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="max-w-6xl mx-auto px-6 pb-20 sm:pb-28 scroll-mt-16"
        >
          <div className="rounded-3xl bg-ae-surface border border-ae-rule p-6 sm:p-12 grid sm:grid-cols-[auto_1fr] gap-8 sm:gap-12 items-center">
            <Image
              src="/avatar.png"
              alt="Sergei Ponomarev"
              width={160}
              height={160}
              className="w-28 h-28 sm:w-40 sm:h-40 rounded-full"
            />
            <div>
              <p className="text-sm font-medium text-ae-flow mb-2">
                Who is behind Shipped
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
                Hi, I&apos;m Sergei.
              </h2>
              <div className="space-y-3 text-lg leading-relaxed text-ae-ink-2 max-w-2xl">
                <p>
                  I&apos;ve been a frontend engineer for about ten years, at
                  CIAN, Xsolla and now a B2B SaaS company, where I work with
                  Claude Code every day.
                </p>
                <p>
                  In my own team I built Claude Code skills for the whole path
                  from a new task to merged code, and mapped our process onto
                  Anthropic&apos;s playbook to see where work gets stuck. Now I
                  do the same for other teams.
                </p>
                <p className="text-ae-ink">
                  No agency, no account managers: you talk to the person doing
                  the work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-ae-ink text-white">
          <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28 text-center">
            <h2 className="ae-display text-4xl sm:text-6xl max-w-3xl mx-auto mb-6">
              Let&apos;s look at your team
            </h2>
            <p className="text-lg text-white/75 max-w-xl mx-auto leading-relaxed mb-10">
              Write a few lines about your team, your stack and where AI work
              gets stuck. I reply within two working days.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-3">
              <EmailButton onDark />
              <LinkedInButton />
              <XButton onDark />
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-6 py-8 text-sm text-ae-ink-2 flex flex-wrap justify-between gap-4">
        <span className="flex items-center gap-2">
          <ShippedMark className="w-5 h-5" />
          Shipped by Sergei Ponomarev
        </span>
        <Link href="/" className="hover:text-ae-ink transition-colors">
          sponom.dev
        </Link>
      </footer>
    </div>
  );
}
