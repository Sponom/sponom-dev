import { localePath, type Locale } from "@/lib/i18n/config";
import { getTranslation } from "@/lib/i18n/get-translation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { SOCIAL_URLS } from "@/components/SocialLinks";

const PRODUCT_URLS = [
  "https://sponom.dev/hows-ai-going/",
  "https://sponom.dev/decider/",
  "https://sponom.dev/recapz/",
  "https://sponom.dev/quit-sugar/",
  "https://chromewebstore.google.com/detail/screenshot-youtube-maker/nipmbloenddjdljjalhmcbaefpmfkgad",
];

export default function HomePage({ lang }: { lang: Locale }) {
  const t = getTranslation(lang);
  const pageUrl = `https://sponom.dev${localePath(lang)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://sponom.dev/#website",
        url: "https://sponom.dev/",
        name: "sponom.dev",
        description: t.metadata.description,
        inLanguage: lang,
        publisher: { "@id": "https://sponom.dev/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://sponom.dev/#person",
        name: "Sergei Ponomarev",
        alternateName: "Sponom Dev",
        url: "https://sponom.dev/",
        email: "mailto:sponom.dev@gmail.com",
        sameAs: SOCIAL_URLS,
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#projects`,
        name: t.projects.sectionTitle,
        itemListElement: t.projects.items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          description: item.description,
          url: PRODUCT_URLS[index],
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header lang={lang} translations={t} />
      <main>
        <Hero translations={t} />
        <Work
          title={t.work.sectionTitle}
          tabs={[
            { id: "services", label: t.services.sectionLabel, content: <Services translations={t} /> },
            { id: "projects", label: t.projects.sectionLabel, content: <Projects lang={lang} translations={t} /> },
          ]}
        />
        <About translations={t} />
        <Contact translations={t} />
      </main>
      <Footer lang={lang} translations={t} />
    </>
  );
}
