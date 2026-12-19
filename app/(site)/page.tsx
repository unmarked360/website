import { HomeView, homeMetadata } from "@/components/pages/home-view";

export const metadata = homeMetadata("en");

export default function HomePage() {
  return <HomeView locale="en" />;
}
