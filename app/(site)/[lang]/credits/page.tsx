import { CreditsView, creditsMetadata } from "@/components/pages/credits-view";
import { localeFromParams } from "@/lib/i18n/params";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props) {
  return creditsMetadata(await localeFromParams(params));
}

export default async function LocaleCreditsPage({ params }: Props) {
  return <CreditsView locale={await localeFromParams(params)} />;
}
