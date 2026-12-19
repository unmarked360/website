import { CreditsView, creditsMetadata } from "@/components/pages/credits-view";

export const metadata = creditsMetadata("en");

export default function CreditsPage() {
  return <CreditsView locale="en" />;
}
