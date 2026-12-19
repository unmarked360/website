import { PrivacyView, privacyMetadata } from "@/components/pages/privacy-view";

export const metadata = privacyMetadata("en");

export default function PrivacyPage() {
  return <PrivacyView locale="en" />;
}
