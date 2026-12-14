import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n/config";
import AppLimitLanding, {
  appLimitMetadata,
} from "@/components/AppLimitLanding";

export const metadata: Metadata = {
  ...appLimitMetadata,
  robots: { index: false, follow: true },
};

export default async function AppLimitPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <AppLimitLanding locale={lang as Locale} />;
}
