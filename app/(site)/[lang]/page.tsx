import { HomeView, homeMetadata } from "@/components/pages/home-view";
import { localeFromParams } from "@/lib/i18n/params";

type Props = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: Props) {
  return homeMetadata(await localeFromParams(params));
}

export default async function LocaleHomePage({ params }: Props) {
  return <HomeView locale={await localeFromParams(params)} />;
}
