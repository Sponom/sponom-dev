import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n/config";
import QuitSugarLanding, {
  quitSugarMetadata,
} from "@/components/QuitSugarLanding";

export const metadata: Metadata = {
  ...quitSugarMetadata,
  robots: { index: false, follow: true },
};

export default async function QuitSugarPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <QuitSugarLanding locale={lang as Locale} />;
}
