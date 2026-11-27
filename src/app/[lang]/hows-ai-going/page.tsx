import { type Locale } from "@/lib/i18n/config";
import HowsAiGoingLanding, {
  howsAiGoingMetadata,
} from "@/components/HowsAiGoingLanding";

export const metadata = howsAiGoingMetadata;

export default async function HowsAiGoingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <HowsAiGoingLanding locale={lang as Locale} />;
}
