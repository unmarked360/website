import Link from "next/link";

export function SiteLinkText({
  text,
  href,
}: {
  text: string;
  href: string;
}) {
  const parts = text.split("unmarked.football");
  if (parts.length === 1) return text;

  return parts.map((part, index) => (
    <span key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 ? <Link href={href}>unmarked.football</Link> : null}
    </span>
  ));
}
