import { TermsView, termsMetadata } from "@/components/pages/terms-view";
import { localeFromParams } from "@/lib/i18n/params";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props) {
  return termsMetadata(await localeFromParams(params));
}

export default async function LocaleTermsPage({ params }: Props) {
  return <TermsView locale={await localeFromParams(params)} />;
}
