import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n/config";
import RecapzLanding, { recapzMetadata } from "@/components/RecapzLanding";

export const metadata: Metadata = {
  ...recapzMetadata,
  robots: { index: false, follow: true },
};

export default async function RecapzPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <RecapzLanding locale={lang as Locale} />;
}
