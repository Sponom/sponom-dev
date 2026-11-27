import type { Metadata } from "next";
import { type Locale } from "@/lib/i18n/config";
import HowsAiGoingLanding, {
  howsAiGoingMetadata,
} from "@/components/HowsAiGoingLanding";

export const metadata: Metadata = {
  ...howsAiGoingMetadata,
  robots: { index: false, follow: true },
};

export default async function HowsAiGoingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <HowsAiGoingLanding locale={lang as Locale} />;
}
