import { TermsView, termsMetadata } from "@/components/pages/terms-view";

export const metadata = termsMetadata("en");

export default function TermsPage() {
  return <TermsView locale="en" />;
}
