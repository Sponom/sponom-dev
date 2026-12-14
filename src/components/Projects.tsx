import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Translation } from "@/lib/i18n/types";

type Status = "inProgress" | "inReview" | "live";

/* Same order as `projects.items` in the locale files. */
interface ProjectLink {
  link?: string;
  logo: string;
  destination: string;
  status: Status;
  internal?: boolean;
}

const projectLinks: ProjectLink[] = [
  {
    link: "/hows-ai-going",
    logo: "/hows-ai-going-icon.png",
    destination: "howsaigoing.org",
    status: "live",
    internal: true,
  },
  {
    link: "/decider",
    logo: "/decider-icon.png",
    destination: "iOS · App Store",
    status: "live",
    internal: true,
  },
  {
    link: "/recapz",
    logo: "/recapz-logo.png",
    destination: "iOS · App Store",
    status: "live",
    internal: true,
  },
  {
    link: "/quit-sugar",
    logo: "/quit-sugar-icon.png",
    destination: "iOS · App Store",
    status: "live",
    internal: true,
  },
  {
    link: "https://chromewebstore.google.com/detail/screenshot-youtube-maker/nipmbloenddjdljjalhmcbaefpmfkgad",
    logo: "/yt-screenshot-logo.png",
    destination: "Chrome Web Store",
    status: "live",
  },
  {
    link: "/app-limit",
    logo: "/app-limit-icon.png",
    destination: "iOS · App Store",
    status: "inProgress",
    internal: true,
  },
];

const STATUS_STYLE: Record<Status, string> = {
  inProgress: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
  inReview: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25",
  live: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
};

interface ProjectsProps {
  lang: Locale;
  translations: Translation;
}

export default function Projects({ lang, translations: t }: ProjectsProps) {
  const all = t.projects.items.map((item, index) => ({ item, meta: projectLinks[index] }));
  // Building first, the newest on top; shipped products after them.
  const groups = [
    {
      label: t.projects.status.building,
      rows: all.filter((p) => p.meta.status !== "live").reverse(),
    },
    {
      label: t.projects.status.shipped,
      rows: all.filter((p) => p.meta.status === "live"),
    },
  ];

  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <section key={group.label}>
          <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-muted mb-3">
            {group.label}
          </h3>
          <ol className="border-t border-border">
            {group.rows.map(({ item, meta }, i) => {
              const hasLink = Boolean(meta.link);
              const external = hasLink && !meta.internal;
              const content = (
                <>
                  <span className="font-mono text-sm text-muted tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Image
                    src={meta.logo}
                    alt=""
                    width={48}
                    height={48}
                    className="rounded-xl ring-1 ring-border"
                  />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span
                        className={`text-lg font-semibold ${
                          hasLink ? "group-hover:text-accent transition-colors" : ""
                        }`}
                      >
                        {item.title}
                        {external ? " ↗" : ""}
                      </span>
                      <span className="text-xs text-muted">{meta.destination}</span>
                    </span>
                    <span className="block text-sm leading-relaxed text-muted mt-1 line-clamp-2">
                      {item.description}
                    </span>
                  </span>
                  <span
                    className={`px-2.5 py-1 border rounded-full text-xs font-medium whitespace-nowrap ${STATUS_STYLE[meta.status]}`}
                  >
                    {t.projects.status[meta.status]}
                  </span>
                </>
              );

              return (
                <li key={meta.link ?? item.title} className="border-b border-border">
                  {meta.link ? (
                    (() => {
                      const href = meta.internal ? localePath(lang, meta.link) : meta.link;
                      const LinkComponent = meta.internal ? Link : "a";
                      return (
                        <LinkComponent
                          href={href}
                          aria-label={`View ${item.title}`}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group grid grid-cols-[1.75rem_auto_1fr_auto] items-center gap-x-4 py-5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {content}
                        </LinkComponent>
                      );
                    })()
                  ) : (
                    <div className="grid grid-cols-[1.75rem_auto_1fr_auto] items-center gap-x-4 py-5 rounded-xl">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
