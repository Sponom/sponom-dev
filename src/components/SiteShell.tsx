import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { locales, localePath, type Locale } from "@/lib/i18n/config";
import { getTranslation } from "@/lib/i18n/get-translation";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
const gaId = rawGaId && /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : null;

export function siteMetadata(lang: Locale): Metadata {
  const t = getTranslation(lang);
  return {
    title: t.metadata.title,
    description: t.metadata.description,
    keywords: t.metadata.keywords,
    authors: [{ name: "Sponom Dev" }],
    creator: "Sponom Dev",
    metadataBase: new URL("https://sponom.dev"),
    alternates: {
      canonical: localePath(lang),
      languages: {
        "x-default": "/",
        ...Object.fromEntries(locales.map((l) => [l, localePath(l)])),
      },
      types: {
        "text/plain": "/llms.txt",
      },
    },
    openGraph: {
      type: "website",
      locale: lang,
      url: `https://sponom.dev${localePath(lang)}`,
      siteName: "sponom.dev",
      title: t.metadata.title,
      description: t.metadata.description,
    },
    twitter: {
      card: "summary_large_image",
      title: t.metadata.title,
      description: t.metadata.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default function SiteShell({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  );
}
