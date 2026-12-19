import { PrivacyView, privacyMetadata } from "@/components/pages/privacy-view";
import { localeFromParams } from "@/lib/i18n/params";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props) {
  return privacyMetadata(await localeFromParams(params));
}

export default async function LocalePrivacyPage({ params }: Props) {
  return <PrivacyView locale={await localeFromParams(params)} />;
}
