import { HANDLE, SOCIALS } from "@/lib/site";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="12"
        cy="12"
        r="4.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M14.2 8.2V6.6c0-.7.5-1.2 1.2-1.2H17V3h-2.1C12.6 3 11 4.7 11 7.1v1.1H9v2.6h2V21h3.2v-10.2h2.3l.4-2.6h-2.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M14.2 4.2c.5 2.4 2.1 4.1 4.6 4.4v2.5c-1.6 0-3.1-.5-4.4-1.4v6.1c0 3.3-2.6 5.8-5.8 5.8S2.8 19.1 2.8 15.8 5.4 10 8.6 10c.4 0 .8 0 1.2.1v2.7c-.4-.1-.8-.2-1.2-.2-1.8 0-3.2 1.4-3.2 3.2s1.4 3.2 3.2 3.2 3.2-1.4 3.2-3.2V4.2h2.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M4.4 4h4.1l3.7 5.1L16.8 4H20l-6.2 7.2L20.2 20h-4.1l-4-5.5L7.2 20H4l6.6-7.6L4.4 4Zm2.3 1.5 9.4 13h1.8L8.5 5.5H6.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

const ICONS = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  TikTok: TikTokIcon,
  Twitter: TwitterIcon,
} as const;

export function SocialLinks({
  className,
  variant,
}: {
  className?: string;
  variant?: "nav";
}) {
  const classes = [
    "social-links",
    variant === "nav" ? "social-links-nav" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <ul className={classes}>
      {SOCIALS.map((item) => {
        const Icon = ICONS[item.label];
        return (
          <li key={item.label}>
            <a
              href={item.href}
              rel="noreferrer"
              target="_blank"
              aria-label={`${item.label} ${HANDLE}`}
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
