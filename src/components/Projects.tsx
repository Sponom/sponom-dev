import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Translation } from "@/lib/i18n/types";

interface ProjectLink {
  link: string;
  logo: string;
  destination: string;
  internal?: boolean;
}

const projectLinks: ProjectLink[] = [
  {
    link: "/hows-ai-going",
    logo: "/hows-ai-going-icon.png",
    destination: "howsaigoing.org",
    internal: true,
  },
  {
    link: "/decider",
    logo: "/decider-icon.png",
    destination: "iOS · App Store",
    internal: true,
  },
  {
    link: "/recapz",
    logo: "/recapz-logo.png",
    destination: "iOS · App Store",
    internal: true,
  },
  {
    link: "https://chromewebstore.google.com/detail/screenshot-youtube-maker/nipmbloenddjdljjalhmcbaefpmfkgad",
    logo: "/yt-screenshot-logo.png",
    destination: "Chrome Web Store",
  },
  {
    link: "https://chromewebstore.google.com/detail/your-qr-code-generator/ampkcjdaobkjgigighjomgfcmomhgpnk",
    logo: "/qr-logo.png",
    destination: "Chrome Web Store",
  },
];

interface ProjectsProps {
  lang: Locale;
  translations: Translation;
}

export default function Projects({ lang, translations: t }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-foreground/[0.02] dark:bg-white/[0.015] border-y border-border/60"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-accent text-xs font-semibold tracking-[0.16em] uppercase mb-3 block">
            {t.projects.sectionLabel}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {t.projects.sectionTitle}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 [&>*:last-child:nth-child(odd)]:md:col-span-2 [&>*:last-child:nth-child(odd)]:md:w-[calc(50%-12px)] [&>*:last-child:nth-child(odd)]:md:mx-auto">
          {t.projects.items.map((project, index) => {
            const meta = projectLinks[index];
            const href = meta.internal
              ? localePath(lang, meta.link)
              : meta.link;
            const linkClass =
              "group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
            const icon = meta.internal ? (
              <svg
                className="w-5 h-5 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0"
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
                className="w-5 h-5 text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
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
                <article className="bg-background dark:bg-white/[0.03] border border-border rounded-2xl p-6 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:shadow-[0_12px_32px_-12px_rgb(43_163_247_/_0.18)] dark:group-hover:shadow-[0_12px_32px_-12px_rgb(56_189_248_/_0.14)] transition-all duration-300 flex flex-col h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <Image
                      src={meta.logo}
                      alt={`${project.title} logo`}
                      width={48}
                      height={48}
                      className="rounded-xl shrink-0 ring-1 ring-black/5 dark:ring-white/10"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-muted mt-0.5">
                        {meta.destination}
                      </p>
                    </div>
                    {icon}
                  </div>

                  <p className="text-muted leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 border border-border/60 bg-foreground/[0.03] dark:bg-white/[0.04] text-muted text-xs font-medium rounded-md"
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
      </div>
    </section>
  );
}
