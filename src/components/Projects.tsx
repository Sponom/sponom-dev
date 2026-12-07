import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Translation } from "@/lib/i18n/types";

interface ProjectLink {
  link: string;
  logo: string;
  destination: string;
  internal?: boolean;
  theme: ProjectTheme;
}

/* Each card wears its product's own colors (the same tokens as its landing page). */
interface ProjectTheme {
  card: string;
  glow: string;
  muted: string;
  tag: string;
  ring: string;
}

const projectLinks: ProjectLink[] = [
  {
    link: "/hows-ai-going",
    logo: "/hows-ai-going-icon.png",
    theme: {
      card: "bg-linear-to-br from-ha-surface to-ha-base text-ha-label border-ha-hairline group-hover:border-ha-cyan/50",
      glow: "bg-ha-cyan/25",
      muted: "text-ha-label-2",
      tag: "bg-ha-cyan/10 text-ha-sky border-ha-cyan/25",
      ring: "ring-white/10",
    },
    destination: "howsaigoing.org",
    internal: true,
  },
  {
    link: "/decider",
    logo: "/decider-icon.png",
    theme: {
      card: "bg-linear-to-br from-dc-sky-2 to-dc-sky-0 text-dc-label border-dc-hairline group-hover:border-dc-peach/50",
      glow: "bg-dc-peach/25",
      muted: "text-dc-label-2",
      tag: "bg-dc-glass text-dc-peach border-dc-hairline",
      ring: "ring-white/10",
    },
    destination: "iOS · App Store",
    internal: true,
  },
  {
    link: "/recapz",
    logo: "/recapz-logo.png",
    theme: {
      card: "bg-linear-to-br from-rc-surface to-rc-tint text-rc-label border-rc-accent/15 group-hover:border-rc-accent/40",
      glow: "bg-rc-accent/20",
      muted: "text-rc-label-2",
      tag: "bg-white/70 text-rc-accent-deep border-rc-accent/20",
      ring: "ring-rc-accent/15",
    },
    destination: "iOS · App Store",
    internal: true,
  },
  {
    link: "/quit-sugar",
    logo: "/quit-sugar-icon.png",
    theme: {
      card: "bg-linear-to-br from-qs-surface to-qs-base-2 text-qs-label border-qs-border group-hover:border-qs-accent/40",
      glow: "bg-qs-sos/15",
      muted: "text-qs-label-2",
      tag: "bg-white/70 text-qs-accent border-qs-accent/20",
      ring: "ring-qs-accent/15",
    },
    destination: "iOS · App Store",
    internal: true,
  },
  {
    link: "https://chromewebstore.google.com/detail/screenshot-youtube-maker/nipmbloenddjdljjalhmcbaefpmfkgad",
    logo: "/yt-screenshot-logo.png",
    theme: {
      card: "bg-linear-to-br from-indigo-500 to-violet-600 text-white border-white/10 group-hover:border-white/40",
      glow: "bg-fuchsia-300/30",
      muted: "text-white/80",
      tag: "bg-white/15 text-white border-white/20",
      ring: "ring-white/25",
    },
    destination: "Chrome Web Store",
  },
];

interface ProjectsProps {
  lang: Locale;
  translations: Translation;
}

export default function Projects({ lang, translations: t }: ProjectsProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6 [&>*:last-child:nth-child(odd)]:md:col-span-2 [&>*:last-child:nth-child(odd)]:md:w-[calc(50%-12px)] [&>*:last-child:nth-child(odd)]:md:mx-auto">
      {t.projects.items.map((project, index) => {
        const meta = projectLinks[index];
        const href = meta.internal ? localePath(lang, meta.link) : meta.link;
        const linkClass =
          "group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
        const icon = meta.internal ? (
          <svg
            className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        ) : (
          <svg
            className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        );

        const linkProps: {
          href: string;
          className: string;
          "aria-label": string;
          target?: string;
          rel?: string;
        } = {
          href,
          className: linkClass,
          "aria-label": `View ${project.title}`,
        };

        if (!meta.internal) {
          linkProps.target = "_blank";
          linkProps.rel = "noopener noreferrer";
        }

        const LinkComponent = meta.internal ? Link : "a";

        return (
          <LinkComponent {...linkProps} key={href}>
            <article
              className={`relative overflow-hidden border rounded-2xl p-6 group-hover:-translate-y-0.5 group-hover:shadow-xl transition-all duration-300 flex flex-col h-full ${meta.theme.card}`}
            >
              <span
                aria-hidden
                className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none ${meta.theme.glow}`}
              />
              <div className="relative flex items-start gap-4 mb-4">
                <Image
                  src={meta.logo}
                  alt={`${project.title} logo`}
                  width={48}
                  height={48}
                  className={`rounded-xl shrink-0 ring-1 ${meta.theme.ring}`}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className={`text-xs mt-0.5 ${meta.theme.muted}`}>
                    {meta.destination}
                  </p>
                </div>
                {icon}
              </div>

              <p
                className={`relative leading-relaxed flex-1 ${meta.theme.muted}`}
              >
                {project.description}
              </p>

              <div className="relative flex flex-wrap gap-2 mt-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2.5 py-1 border text-xs font-medium rounded-md ${meta.theme.tag}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </LinkComponent>
        );
      })}
    </div>
  );
}
