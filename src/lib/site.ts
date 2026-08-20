export const SITE_NAME = "Fan site";

export const LAUNCH_ISO = "2026-11-19T00:00:00.000Z";
export const LAUNCH_DISPLAY = "November 19, 2026";

export const NAV = [
  { href: "/release-date", label: "Release date" },
  { href: "/pc-release-date", label: "PC" },
  { href: "/editions", label: "Editions" },
  { href: "/trailers", label: "Trailers" },
  { href: "/news", label: "News" },
  { href: "/faq", label: "FAQ" },
  { href: "/wallpapers", label: "Wallpapers" },
] as const;

export const STORES_HREF = "/editions";
export const STORES_LABEL = "Official stores";

export const NEWSWIRE =
  "https://www.rockstargames.com/newswire";

export const DISCLAIMER =
  "Not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. All trademarks are the property of their respective owners.";

export const ART_DISCLAIMER =
  "Artwork on this site is independently created. It is not official Grand Theft Auto VI material and does not appear in the game.";

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}
