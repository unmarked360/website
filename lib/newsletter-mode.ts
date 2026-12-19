import { newsletterConfigured } from "./newsletter";

export function getNewsletterMode(): "live" | "preview" | "hidden" {
  if (newsletterConfigured()) return "live";
  return "preview";
}
